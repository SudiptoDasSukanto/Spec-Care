import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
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
const parseDate = (dateString) => {
  return dayjs(dateString, "YYYY-MM-DDTHH:mm:ss.S");
};

const UpdateEvent = () => {
  const { eventId } = useParams(); // Get event ID from URL
  const [form] = Form.useForm();
  const [mapModalVisible, setMapModalVisible] = useState(false);
  const [location, setLocation] = useState("");
  const [locationInfo, setLocationInfo] = useState(null);
  const [content, setContent] = useState("");
  const [fileList, setFileList] = useState([]);
  const [previewImage, setPreviewImage] = useState("");
  const [previewVisible, setPreviewVisible] = useState(false);
  const [loading, setLoading] = useState(false); // Loading state for the submit button
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch existing event data
    const fetchEventDetails = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_Backend}/auth/findEvent/${eventId}`
        );
        form.setFieldsValue({
          title: data.title,
          startDateTime: parseDate(data.startTime),
          endDateTime: parseDate(data.endTime),
          fee: data.fee,
          eventType: data.eventType,
        });
        setContent(JSON.parse(data.description));
        setLocation(data.location?.address || "");
        setLocationInfo(data.location || null);

        // If the event has a cover image
        if (data.coverPictureUrl) {
          setFileList([
            {
              uid: "-1",
              name: "cover.jpg",
              status: "done",
              url: data.coverPictureUrl,
            },
          ]);
          setPreviewImage(data.coverPictureUrl);
        }
      } catch (error) {
        message.error("Failed to load event details.");
      }
    };

    fetchEventDetails();
  }, [eventId, form]);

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

  const handleUpdateEvent = async (values) => {
    try {
      setLoading(true);
      let urlName = null;

      // Check if a new image is uploaded
      if (fileList[0]?.originFileObj) {
        urlName = await uploadImage(fileList[0].originFileObj);
        if (!urlName) return;
      } else {
        urlName = fileList[0]?.url; // Use existing image if not updated
      }

      const response = await axios.put(
        `${import.meta.env.VITE_Backend}/auth/updateEvent/${eventId}`,
        {
          title: values.title,
          description: JSON.stringify(content),
          location: JSON.stringify(locationInfo),
          startTime: values.startDateTime,
          endTime: values.endDateTime,
          fee: values.fee,
          eventType: values.eventType,
          coverPictureUrl: urlName,
        }
      );

      if (response.status === 200) {
        message.success("Event updated successfully!");
        navigate(`/admin/event`);
      } else {
        message.error("Failed to update event. Please try again.");
      }
    } catch (error) {
      message.error(`Failed to update event: ${error.message}`);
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
      <h2 className="text-center text-2xl font-bold ">Update Event</h2>
      <Form form={form} onFinish={handleUpdateEvent} layout="vertical">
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
              // Convert value to dayjs object
              value={dayjs()}
              // Ensure onChange passes a valid dayjs object
              onChange={(date) =>
                form.setFieldsValue({
                  startDateTime: date ? dayjs(date) : null,
                })
              }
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
              value={dayjs()}
              onChange={(date) =>
                form.setFieldsValue({ endDateTime: date ? dayjs(date) : null })
              }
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
              <Form.Item name="location" label="Location">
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

        <Form.Item name="cover" label="Cover Photo">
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

          <Modal
            visible={previewVisible}
            title="Preview Cover Photo"
            footer={null}
            onCancel={handleCancel}
          >
            <img alt="cover" style={{ width: "100%" }} src={previewImage} />
          </Modal>
        </Form.Item>

        <Form.Item>
          <button
            disabled={loading}
            style={{ width: "50%" }}
            className=" min-w-[250px] border border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white rounded-md px-2 py-1 duration-300 flex justify-center "
          >
            {!loading ? (
              "Update Event"
            ) : (
              <div className="mr-2 flex justify-center items-center">
                {" "}
                <Spinner Size={6}></Spinner>Updating Event
              </div>
            )}
          </button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default UpdateEvent;
