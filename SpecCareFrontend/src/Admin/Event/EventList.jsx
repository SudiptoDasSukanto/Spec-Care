import { useNavigate } from "react-router-dom";
import useFetch from "../../API Handle/useFetch";
import {  message,  Space, Table } from "antd";
import { useEffect, useState } from "react";
import axios from "axios";
import { FiEdit, FiTrash2, FiEye } from "react-icons/fi"; // Importing icons
import Swal from "sweetalert2";

const EventList = () => {
  const [pageNumber, setCurrentPage] = useState(1);
  const [url, setURL] = useState(`/auth/allEvent?page=${pageNumber - 1}`);
  const { data, loading, setData , refetch } = useFetch(url);
  const navigate = useNavigate();
  useEffect(()=>{
    setURL(`/auth/allEvent?page=${pageNumber - 1}`)
  },[pageNumber,setURL])


  const showDeleteConfirm = (record) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#216a70",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
      customClass: {
        popup: "swal-small",
        icon: "swal-icon",
      },
    }).then(async (result) => {
      if (result.isConfirmed) {
        await handleDelete(record.id);
      }
    });
  };


  const handleDelete = async (recordToDelete) => {
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_Backend}/auth/deleteEvent/${recordToDelete}`
      );
      if (response.status === 200) {
        message.success("Event deleted successfully!");
        refetch();
        
      } else {
        message.error("Failed to delete resource. Please try again.");
      }
    } catch (error) {
      console.error("Error deleting resource:", error);
      message.error("An error occurred while deleting the resource.");
    }
  };

  const columns = [
    {
      title: "Title",
      dataIndex: "title",
    },
    {
      title: "Start Time",
      dataIndex: "startTime",
    },
    {
      title: "End Time",
      dataIndex: "endTime",
    },
    {
      title: "Fee",
      dataIndex: "fee",
    },
    {
      title: "Event Type",
      dataIndex: "eventType",
    },
    {
      title: "Action",
      render: (text, record) => (
        <Space direction="horizontal">
          <button
            className="border-2 border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white rounded-md px-2 py-1 duration-300 flex items-center"
            onClick={() => navigate(`/admin/update-event/${record.id}`)}
          >
            <FiEdit className="mr-1" /> Edit
          </button>
          <button
            className="border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white rounded-md px-2 py-1 duration-300 flex items-center"
            onClick={() => showDeleteConfirm(record)}
          >
            <FiTrash2 className="mr-1" /> Delete
          </button>
          <button
            className="border-2 border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white rounded-md px-2 py-1 duration-300 flex items-center"
            onClick={() => navigate(`/admin/event/${record.id}`)}
          >
            <FiEye className="mr-1" /> View
          </button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Event List</h1>
      <button
        className="mb-4 border-2 border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white rounded-md px-2 py-2 duration-300"
        onClick={() => navigate("/admin/create-event")}
      >
        Create Event
      </button>
      <Table
        dataSource={data?.content}
        columns={columns}
        loading={loading}
        pagination={{
          total: data?.totalElements,
          current: pageNumber,
          onChange: (page) => setCurrentPage(page),
          showSizeChanger: false,
        }}
      />
    </div>
  );
};

export default EventList;
