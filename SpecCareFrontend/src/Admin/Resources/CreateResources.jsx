import { useState } from "react";
import { Form, Input, Button, Upload, Modal, message, Select } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import Editor from "../../component/Editor-Render/Editor";
import { uploadImage } from "../../API Handle/uploadImage";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Spinner from "@/component/Spinner";

const { Option } = Select;

const CreateResources = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [fileList, setFileList] = useState([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [editorContent, setEditorContent] = useState("");
  const navigate = useNavigate();

  const handleFileChange = ({ fileList: newFileList }) =>
    setFileList(newFileList);

  const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj);
    }
    setPreviewImage(file.url || file.preview);
    setPreviewVisible(true);
  };

  const handleCancel = () => setPreviewVisible(false);

  const onFinish = async (values) => {
    try {
      setLoading(true);
      const urlName = await uploadImage(fileList[0].originFileObj);
      if (!urlName) return;

      const response = await axios.post(`${import.meta.env.VITE_Backend}/auth/addBlog`, {
        title: values.title,
        description: JSON.stringify(editorContent),
        coverPictureUrl: urlName,
        types: values.types, // Add the selected type
        id: JSON.parse(localStorage.getItem("user")).id, // Use app_user ID
      });
      console.log(response);

      if (response?.status === 200) {
        message.success("Resource created successfully!");
        form.resetFields();
        navigate(`/admin/resources`);
      }else if (response.statusCodeValue==400){
        message?.error(response.message)
      }
       else {
        message.error("Failed to create resource. Please try again.");
      }
    } catch (error) {
      message.error(`Failed to create resource: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-4 p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6">Create Resource</h1>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        {/* Blog Type Selection */}
        {/* Title Input */}
        <Form.Item
          name="title"
          label="Title"
          rules={[
            { required: true, message: "Please input the resource title!" },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="types"
          label="Blog Type"
          rules={[{ required: true, message: "Please select the blog type!" }]}
        >
          <Select placeholder="Select blog type">
            <Option value="Autism Awareness">Autism Awareness</Option>
            <Option value="Early Intervention">Early Intervention</Option>
            <Option value="Sensory Sensitivities">Sensory Sensitivities</Option>
            <Option value="Social Challenges">Social Challenges</Option>
            <Option value="Myths & Misconceptions">
              Myths & Misconceptions
            </Option>
            <Option value="Autism in Adulthood">Autism in Adulthood</Option>
            <Option value="Education">Education</Option>
            <Option value="Parenting">Parenting</Option>
          </Select>
        </Form.Item>

        

        {/* Description (Editor) */}
        <Form.Item
          name="description"
          label="Description"
          rules={[
            {
              required: true,
              validator: () => {
                if (!editorContent || editorContent.length === 0) {
                  return Promise.reject("Please enter the details");
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <Editor setEditorContent={setEditorContent}></Editor>
        </Form.Item>

        {/* Cover Image Upload */}
        <Form.Item
          name="cover"
          label="Cover Image"
          rules={[{ required: true, message: "Please upload a cover image!" }]}
        >
          <Upload
            listType="picture-card"
            fileList={fileList}
            beforeUpload={() => false}
            onChange={handleFileChange}
            onPreview={handlePreview}
            showUploadList={{
              showRemoveIcon: true,
              showPreviewIcon: true,
              showDownloadIcon: false,
            }}
            className="cover-photo-upload"
          >
            {fileList.length >= 1 ? null : (
              <div>
                <PlusOutlined />
                <div style={{ marginTop: 8 }}>Upload</div>
              </div>
            )}
          </Upload>
        </Form.Item>

        {/* Submit Button */}
        <Form.Item className="flex justify-center">
          <button
            type="submit"
            disabled={loading}
            className={`text-lg border border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white rounded-md px-4 py-2 flex items-center justify-center min-w-[250px] duration-300 ${
              loading ? "cursor-not-allowed opacity-50" : ""
            }`}
          >
            {loading ? (
                <Spinner Size={6}></Spinner>
            ) : null}
            <p className="ml-2">{loading ? "Loading..." : "Create Resource"}</p>
          </button>
        </Form.Item>
      </Form>

      {/* Image Preview Modal */}
      <Modal
        open={previewVisible}
        title="Image Preview"
        footer={null}
        onCancel={handleCancel}
      >
        <img alt="preview" style={{ width: "100%" }} src={previewImage} />
      </Modal>
    </div>
  );
};

// Helper function to get base64 from file
const getBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

export default CreateResources;
