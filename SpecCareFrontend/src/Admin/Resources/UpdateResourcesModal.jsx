import { useState, useEffect } from "react";
import { Form, Input, Button, Upload, Modal, message, Select } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import Editor from "../../component/Editor-Render/Editor";
import { uploadImage } from "../../API Handle/uploadImage";
import axios from "axios";

const { Option } = Select;

const UpdateResourcesModal = ({ visible, onClose, resourceData }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [fileList, setFileList] = useState([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [editorContent, setEditorContent] = useState(resourceData?.description || "");
  const [isChanged,setIsChanged]= useState(false);

  useEffect(() => {
    if (resourceData) {
      form.setFieldsValue({
        title: resourceData.title,
        types: resourceData.types,
      });
      setFileList(
        resourceData.coverPictureUrl
          ? [
              {
                uid: "-1",
                name: "cover.png",
                status: "done",
                url: resourceData.coverPictureUrl,
              },
            ]
          : []
      );
    }
  }, [resourceData, form]);

  const handleFileChange = ({ fileList: newFileList }) => setFileList(newFileList);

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
      let urlName = resourceData.coverPictureUrl; 
      if (fileList[0]?.originFileObj) {
        urlName = await uploadImage(fileList[0].originFileObj);
        if (!urlName) return;
      }

      const response = await axios.put(
        `${import.meta.env.VITE_Backend}/auth/updateBlog?id=${resourceData.id}`,
        {
          title: values.title,
          description: isChanged ? JSON.stringify(editorContent) : resourceData?.description ,
          coverPictureUrl: urlName,
          type: values.types,
        }
      );

      if (response.status === 200) {
        message.success("Resource updated successfully!");
        form.resetFields();
        onClose();  // Close modal
      } else {
        message.error("Failed to update resource. Please try again.");
      }
    } catch (error) {
      message.error(`Failed to update resource: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="Update Resource"
      open={visible}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <div className="max-w-3xl mx-auto mt-2 p-6 bg-white rounded-lg max-h-[500px] overflow-y-scroll ">
        <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: "Please input the resource title!" }]}
          >
            <Input />
          </Form.Item>
          {/* Blog Type Selection */}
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
              <Option value="Myths & Misconceptions">Myths & Misconceptions</Option>
              <Option value="Autism in Adulthood">Autism in Adulthood</Option>
              <Option value="Education">Education</Option>
              <Option value="Parenting">Parenting</Option>
            </Select>
          </Form.Item>

         
         
          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: false}]}
          >
            <Editor initialData={resourceData?.description ? JSON.parse(resourceData?.description) : editorContent } setEditorContent={setEditorContent}  setIsChanged={setIsChanged} />
          </Form.Item>

          <Form.Item
            name="cover"
            label="Cover Image"
            rules={[{ required: false, message: "Please upload a cover image!" }]}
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
            >
              {fileList.length >= 1 ? null : (
                <div>
                  <PlusOutlined />
                  <div style={{ marginTop: 8 }}>Upload</div>
                </div>
              )}
            </Upload>
          </Form.Item>

          <Form.Item className="flex justify-center">
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              style={{ width: "50%" }}
              className="min-w-[250px] bg-teal-700"
            >
              Update Resource
            </Button>
          </Form.Item>
        </Form>

        <Modal
          open={previewVisible}
          title="Image Preview"
          footer={null}
          onCancel={handleCancel}
        >
          <img alt="preview" style={{ width: "100%" }} src={previewImage} />
        </Modal>
      </div>
    </Modal>
  );
};

const getBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });

export default UpdateResourcesModal;
