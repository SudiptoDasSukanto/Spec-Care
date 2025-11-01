import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Form,
  Input,
  Button,
  message,
  Upload,
  DatePicker,
  InputNumber,
  Radio,
} from "antd";
import axios from "axios";
import { PlusOutlined } from "@ant-design/icons";
import Modal from "antd/es/modal/Modal";
import QuillEditor from "../../component/Editor-Render/QuillEditor";
import { uploadImage } from "../../API Handle/uploadImage";
import MapModal from "../../component/MapModal";
import Spinner from "@/component/Spinner";

const CreateEvent = () => {
  const [form] = Form.useForm();
  const [mapModalVisible, setMapModalVisible] = useState(false);
  const [location, setLocation] = useState("");
  const [locationInfo, setLocationInfo] = useState(null);
  const [content, setContent] = useState("");
  const navigate = useNavigate();
  const [fileList, setFileList] = useState([]);
  const [previewImage, setPreviewImage] = useState("");
  const [previewVisible, setPreviewVisible] = useState(false);
  const [loading, setLoading] = useState(false); // Loading state for the submit button
  useEffect(() => {
    console.log(location);
  }, [location]);

  const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj);
    }
    setPreviewImage(file.url || file.preview);
    setPreviewVisible(true);
  };

  const handleCancel = () => setPreviewVisible(false);

  const getBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleCreateEvent = async (values) => {
    try {
      setLoading(true); 
      const urlName = await uploadImage(fileList[0].originFileObj);
      if (!urlName) return;
      const response = await axios.post(
        `${import.meta.env.VITE_Backend}/auth/addEvent`,
        { title: values.title, description: JSON.stringify(content),  location: JSON.stringify(locationInfo),
          startTime: values.startDateTime,
          endTime: values.endDateTime,
          fee: values.fee,
          eventType: values.eventType,
          coverPictureUrl: urlName,
         },
        // {
        //   headers: {
        //     "Content-Type": "application/json",
        //     Authorization: `Bearer ${localStorage.getItem("token")}`,
        //   },
        //   withCredentials: true,
        // }
      );
      console.log(response);

      if (response.status === 200) {
        message.success("Event created successfully!");
        form.resetFields(); 
        navigate(`/admin/event`);
      } else {
        message.error("Failed to create event. Please try again.");
      }
    } catch (error) {
      message.error(`Failed to create event: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = ({ fileList }) => {
    setFileList(fileList.slice(-1));
    setPreviewImage(
      fileList.length > 0
        ? fileList[fileList.length - 1].url ||
            fileList[fileList.length - 1].preview
        : ""
    );
  };

  return (
    <div>
      <h2 className="text-center text-2xl font-bold ">Create Event</h2>
      <Form form={form} onFinish={handleCreateEvent} layout="vertical">
        <Form.Item
          name="title"
          label="Title"
          rules={[{ required: true, message: "Please enter the title" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="content"
          label="Event Description"
          rules={[
            {
              required: true,
              validator: () => {
                if (!content || content.length === 0) {
                  return Promise.reject("Please enter the event description");
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <QuillEditor
            description={content}
            setEventDescription={setContent}
          ></QuillEditor>
        </Form.Item>
        <div className="grid grid-cols-4 gap-2">
          <Form.Item
            name="startDateTime"
            label="Event Start Date and Time"
            className="w-full"
            rules={[
              {
                required: true,
                message: "Please select the start date and time",
              },
            ]}
          >
            <DatePicker
              showTime
              format="YYYY-MM-DD HH:mm:ss"
              placeholder="Select start date and time"
            />
          </Form.Item>

          <Form.Item
            name="endDateTime"
            label="Event End Date and Time"
            className="w-full"
            rules={[
              {
                required: true,
                message: "Please select the end date and time",
              },
            ]}
          >
            <DatePicker
              showTime
              format="YYYY-MM-DD HH:mm:ss"
              placeholder="Select end date and time"
            />
          </Form.Item>

          <Form.Item
            name="fee"
            label="Event Fee"
            
            rules={[{ required: true, message: "Please enter the event fee" }]}
          >
            <InputNumber
              className="w-[50%]"
              min={0}
              step={0.01}
              formatter={(value) =>
                `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
              }
              parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
            />
          </Form.Item>
          <Form.Item
            name="eventType"
            label="Event Type"
            rules={[
              { required: true, message: "Please select the event type" },
            ]}
          >
            <Radio.Group>
              <Radio value="online">Online</Radio>
              <Radio value="offline">Offline</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
        <Form.Item
          noStyle
          shouldUpdate={(prevValues, currentValues) =>
            prevValues.eventType !== currentValues.eventType
          }
        >
          {({ getFieldValue }) =>
            getFieldValue("eventType") === "offline" && (
              <Form.Item
                name="location"
                label="Location"
                rules={[
                  {
                    required: false,
                    message: "Please enter the event location",
                  },
                ]}
              >
                <div
                  onClick={() => setMapModalVisible(true)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-700 cursor-pointer hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {location || "Click to select location"}
                </div>
              </Form.Item>
            )
          }
        </Form.Item>

        <MapModal
          isOpen={mapModalVisible}
          onClose={() => setMapModalVisible(false)}
          setLocation={setLocation}
          setLocationInfo={setLocationInfo}
        ></MapModal>
        <Form.Item
          name="cover"
          label="Cover Photo"
          rules={[{ required: false, message: "Please upload a cover photo!" }]}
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
        <Form.Item className="flex justify-center">
          <button
            disabled={loading}
            style={{ width: "50%" }}
            className=" min-w-[250px] border border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white rounded-md px-2 py-1 duration-300 flex justify-center "
          >
            {!loading ? "Create Event" : <div className="mr-2 flex justify-center items-center"> <Spinner Size={6}></Spinner>Creating event</div> }
          </button>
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
  );
};

export default CreateEvent;
