from flask import Flask, request, jsonify
from transformers import pipeline
import pandas as pd
import joblib
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
import requests
from openai import OpenAI
from flask_cors import CORS
import os

from dotenv import load_dotenv
load_dotenv()

app = Flask(__name__)
CORS(app)

# Toxicity classifier
classifier = pipeline("text-classification", model="unitary/toxic-bert")

# Load the trained model and columns for therapist recommendation
model = joblib.load('therapist_recommendation_model.pkl')
model_columns = joblib.load('model_columns.pkl')

# Set up the SQLAlchemy engine and session
DATABASE_URI = os.getenv('DATABASE_URI', 'postgresql+psycopg2://postgres:WEEFnChcPqelzLizprfyhbwzdYErSZvc@postgres.railway.internal:5432/railway')
engine = create_engine(DATABASE_URI)
Session = sessionmaker(bind=engine)

# Initialize OpenAI client
openai_key =  os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=openai_key)
springboot_url = "https://speccarebackend-production.up.railway.app/auth/saveMessage"

@app.route('/checkToxicity', methods=['POST'])
def check_toxicity():
    data = request.get_json()
    blog_content = data.get('blogContent', '')
    result = classifier(blog_content)
    is_toxic = any(res['label'] == 'toxic' and res['score'] > 0.8 for res in result)
    return jsonify({"isToxic": is_toxic})

@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.json

    if 'patient_condition' in data and isinstance(data['patient_condition'], str):
        data['patient_condition'] = data['patient_condition'].split(',')

    if 'session_count' not in data:
        data['session_count'] = 0

    input_data = pd.DataFrame([data])
    conditions = pd.get_dummies(input_data['patient_condition'].apply(pd.Series).stack()).groupby(level=0).sum()
    input_data = input_data.drop('patient_condition', axis=1).join(conditions)
    input_data_encoded = pd.get_dummies(input_data, columns=['location', 'expertise'])
    input_data_encoded = input_data_encoded.reindex(columns=model_columns, fill_value=0)

    try:
        probabilities = model.predict_proba(input_data_encoded)[0]
        therapist_ids = model.classes_
        therapist_probabilities = list(zip(therapist_ids, probabilities))
        sorted_therapists = sorted(therapist_probabilities, key=lambda x: x[1], reverse=True)

        # Fetch detailed information for recommended therapists
        recommended_ids = [int(tid) for tid, _ in sorted_therapists]
        session = Session()

        # Query to fetch all details of recommended therapists
        query = text("""
            SELECT t.*, u.first_name, u.last_name, u.dp, u.contact_no
            FROM therapists t
            JOIN app_user u ON t.app_user_id = u.id
            WHERE t.id IN :ids
        """)
        result = session.execute(query, {'ids': tuple(recommended_ids)}).fetchall()
        session.close()

        therapists_info = {
            row[1]: {
                'appUser': row[0],
                'id': row[1],
                'offlinefee': row[2],
                'onlinefee': row[3],
                'bio': row[4],
                'current_hospital': row[5],
                'degrees': row[6],
                'expertise': row[7],
                'place': row[8],
                'registrationNumber': row[9],
                'rating': row[10],
                'firstName': row[11],
                'lastName': row[12],
                'dp': row[13],
                'contactNo': row[14]
            }
            for row in result
        }

        return jsonify({
            'recommended_therapists': [{
                'therapist_id': int(tid),
                'probability': float(prob),
                'details': therapists_info.get(int(tid), {})
            } for (tid, prob) in sorted_therapists]
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/ask-question', methods=['POST'])
def ask_question():
    try:
        data = request.get_json()
        question = data.get('question')
        user_id = data.get('userId')

        if not question or not user_id:
            return jsonify({"error": "Question and userId are required"}), 400

        first_prompt = """You are a helpful assistant designed to assist in our website as AI Chat Bot. SpecCare is a comprehensive mobile and web application designed to connect autism
        specialists with individuals affected by autism, including their families. Our platform
        aims to provide a robust support network, facilitate seamless communication, resource
        sharing, and easy access to specialized services, all within a centralized and user-friendly
        interface. Try to answer more precisely in range of 200 words"""

        # OpenAI API call
        completion = client.chat.completions.create(
            model="gpt-3.5-turbo-1106",
            response_format={"type": "text"},
            messages=[
                {"role": "system", "content": first_prompt},
                {"role": "user", "content": question}
            ]
        )
        answer = completion.choices[0].message.content

        # Prepare payload to call the Spring Boot API
        payload = {
            "question": question,
            "answer": answer,
            "userId": user_id
        }

        # Save question/answer to Spring Boot API
        response = requests.post(springboot_url, json=payload)
        if response.status_code == 200:
            return jsonify({
                "question": question,
                "answer": answer,
                "message": "Question and answer saved successfully."
            }), 200
        else:
            return jsonify({
                "error": "Failed to save the question and answer",
                "details": response.text
            }), 500

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000, debug=True)
