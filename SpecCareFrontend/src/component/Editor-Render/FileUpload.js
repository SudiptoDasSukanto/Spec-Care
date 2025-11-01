import axios from "axios";
import { toast } from "react-toastify";

const FileUpload = async (file) => {
    if (!file) {
        alert("No File Selected");
        return null;
    }
    try {
        const access_token = localStorage.getItem('access_token');
        if (!access_token) {
            alert("User Not Logged In");
            return null;
        }
        // console.log(file);
        const formData = new FormData();
        formData.append("key1", file);
        const res = await axios.post("https://cdn.vasha.com.bd/file",
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                    "Authorization": `Bearer ${access_token}`,
                },
                withCredentials: true,
            }
        );

        if (!res.data.upload_success?.key1) {
            toast("Image Not Uploaded");
            return null;
        }
        toast("Image Uploaded Successfully");
        return res?.data?.upload_success?.key1;
    } catch (error) {
        console.error("Error uploading image:", error);
        toast("Image Upload Failed");
        return null;
    }
};

export default FileUpload;