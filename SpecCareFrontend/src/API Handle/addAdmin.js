import axios from 'axios';

const addAdmin = async (adminData) => {
  try {
    const response = await axios.post('/auth/addAdmin', {
        "firstName": adminData.firstName,
        "lastName": adminData.lastName,
        "email": adminData.email,
        "password": adminData.password,
    });
    return response.data;
  } catch (error) {
    console.error('Error adding admin:', error);
    throw error;
  }
};

export default addAdmin;
