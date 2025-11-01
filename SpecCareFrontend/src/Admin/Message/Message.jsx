import { Form, Input, message, Modal, Table } from "antd";
import useFetch from "../../API Handle/useFetch";
import { useState } from "react";
import { FaReplyAll } from "react-icons/fa";
import { FiEye } from "react-icons/fi";
import TextArea from "antd/es/input/TextArea";

const Message = () => {
  const { data, loading, refetch } = useFetch(`/auth/allContact`);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [isReplyModalVisible, setIsReplyModalVisible] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [createloading, setCreateLoading] = useState(false);

  // Modal cancel handlers
  const handleViewCancel = () => {
    setIsViewModalVisible(false);
    setSelectedMessage(null);
  };
  
  const handleReplyCancel = () => {
    setIsReplyModalVisible(false);
    setSelectedMessage(null);
  };

  const onReplyFinish = async (values) => {
    try {
      setCreateLoading(true);
      console.log(values);
      const response = await fetch(`${import.meta.env.VITE_Backend}/auth/replyToMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          replyMessage: values.replyMessage,
          messageId: selectedMessage._id, // Pass the message ID
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send the reply");
      }

      setIsReplyModalVisible(false);
      refetch();
      message.success("Reply sent successfully!");
    } catch (error) {
      console.error("Error sending reply:", error);
      message.error("Failed to send the reply.");
    }
    setCreateLoading(false);
  };

  // Table columns with view and reply buttons
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Subject",
      dataIndex: "subject",
    },
    {
      title: "View Message",
      render: (text, record) => (
        <button
          className="border-2 border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white rounded-md px-2 py-1 duration-300 flex items-center"
          onClick={() => {
            setSelectedMessage(record);
            setIsViewModalVisible(true);
          }}
        >
          <FiEye className="mr-1" /> <p>View</p>
        </button>
      ),
    },
    {
      title: "Reply",
      render: (text, record) => (
        <button
          className="border-2 border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white rounded-md px-2 py-1 duration-300 flex items-center"
          onClick={() => {
            setSelectedMessage(record);
            setIsReplyModalVisible(true);
          }}
        >
          <FaReplyAll className="mr-1" /> <p>Reply</p>
        </button>
      ),
    },
  ];

  return (
    <div>
      <h1 className="text-3xl my-4 font-bold text-center text-teal-600 my-4">User Messages</h1>

      <div className="md:mx-20 md-4 border-2 rounded-xl">
        <Table columns={columns} dataSource={data} loading={loading} />
      </div>

      {/* View Message Modal */}
      <Modal
        title="View Message"
        visible={isViewModalVisible}
        onCancel={handleViewCancel}
        footer={null}
        centered
      >
        {selectedMessage && (
          <div>
            <p><strong>Name:</strong> {selectedMessage.name}</p>
            <p><strong>Email:</strong> {selectedMessage.email}</p>
            <p><strong>Subject:</strong> {selectedMessage.subject}</p>
            <p><strong>Message:</strong> {selectedMessage.message}</p>
          </div>
        )}
      </Modal>

      {/* Reply Message Modal */}
      <Modal
        title="Reply to Message"
        visible={isReplyModalVisible}
        onCancel={handleReplyCancel}
        footer={null}
        centered 
      >
        {selectedMessage && (
          <Form layout="vertical" onFinish={onReplyFinish}>
            <Form.Item
              label="Reply Message"
              name="replyMessage"
              rules={[{ required: true, message: "Please enter your reply" }]}
            >
              <TextArea rows={4} placeholder="Type your reply..." />
            </Form.Item>
            <button
              type="submit"
              className="w-full bg-teal-600 text-white font-medium py-2 px-4 rounded-md shadow hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
              disabled={createloading}
            >
              {createloading ? "Sending..." : "Send Reply"}
            </button>
          </Form>
        )}
      </Modal>
    </div>
  );
};

export default Message;
