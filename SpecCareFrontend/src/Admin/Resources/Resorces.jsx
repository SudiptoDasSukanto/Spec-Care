import { message, Space, Table } from "antd";
import useFetch from "../../API Handle/useFetch";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import BlogTopicOptions from "@/component/BlogTopicOptions";
import { FaSearch } from "react-icons/fa";
import UpdateResourcesModal from "./UpdateResourcesModal";
import { FiEdit, FiEye, FiTrash2 } from "react-icons/fi";
import Swal from "sweetalert2";

const Resorces = () => {
  const [pageNumber, setCurrentPage] = useState(1);
  const [title, setTitle] = useState("");
  const [searchText, setSearchTerm] = useState("");
  const [topicName, setTopicName] = useState("");
  const [updateBlog, setUpdateBlog] = useState(null);
  const [updateModal, setUpdateModal] = useState(false);

  const [url, setURL] = useState(
    `/auth/getBlogsByTypeAndTitle?page=${
      pageNumber - 1
    }&types=${topicName}&title=${title}`
  );
  const { data, loading, setData, refetch } = useFetch(url);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState(null);
  useEffect(() => {
    let baseUrl = `/auth/getBlogsByTypeAndTitle?page=${
      pageNumber - 1
    }&types=${topicName}&title=${title}`;
    setURL(baseUrl);
  }, [pageNumber, topicName, title]);
  const showDeleteConfirm = (record) => {
    setRecordToDelete(record.id);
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
        await handleDelete();
      }
    });
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setRecordToDelete(null);
  };
  const handleStatusUpdate = async(id, status)=>{
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_Backend}/auth/updateBlogPublish?id=${id}&publish=${status}`
      );
      if (response.status === 200) {
        message.success("Status Updated successfully!");
        refetch();
      } else {
        message.error("Failed to update status . Please try again.");
      }
    } catch (error) {
      console.error("Error deleting resource:", error);
      message.error("An error occurred while update.");
    }
  }

  const handleEdit = (record) => {
    setUpdateBlog(record);
    setUpdateModal(true);
  };

  const handleDelete = async () => {
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_Backend}/auth/deleteBlog/${recordToDelete}`
      );
      if (response.status === 200) {
        message.success("Resource deleted successfully!");
        refetch();
      } else {
        message.error("Failed to delete resource. Please try again.");
      }
    } catch (error) {
      console.error("Error deleting resource:", error);
      message.error("An error occurred while deleting the resource.");
    }
  };

  const navigate = useNavigate();
  const columns = [
    {
      title: "Title",
      dataIndex: "title",
    },
    {
      title: "Creator Profile",
      dataIndex: "coverPictureUrl",
      render: (text, record) => (
        <div className="w-10 h-10">
          {record.appuser_photo ? (
            <img
              className="rounded-full h-full w-full"
              src={record.appuser_photo}
            ></img>
          ) : (
            <div className="w-full h-full bg-teal-700 rounded-full text-white flex items-center justify-center">
              <p>{record.appuser_name[0]}</p>
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Creator Name",
      dataIndex: "appuser_name",
    },
    {
      title: "Published Staus",
      dataIndex: "publish",
      render: (text, record) => (  
        <Space direction="horizontal">
          < >{record.publish ? <p className=" text-green-600 mr-5 ">Published</p> :<p className="text-red-500">Unpublished</p> }</>
          <button
            className={`border-2 ${!record.publish ?"border-teal-700 text-teal-700 hover:bg-teal-700":'border-red-700 text-red-700 hover:bg-red-700' }  hover:text-white rounded-md px-2 py-1 duration-300 flex items-center`}
            onClick={() => handleStatusUpdate(record.id,!record.publish )}
          >
            <FiEdit className="mr-1" /> <p>{!record.publish ? "Published" :"Unpublished" }</p>
          </button>
        </Space>  
      ),
    },
    {
      title: "Topic Name",
      dataIndex: "types",
    },
    {
      title: "Action",
      render: (text, record) => (
        <Space direction="horizontal">
          <button
            className="border-2 border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white rounded-md px-2 py-1 duration-300 flex items-center"
            onClick={() => handleEdit(record)}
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
            onClick={() => navigate(`/admin/resources/${record.id}`)}
          >
            <FiEye className="mr-1" /> View
          </button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <h1 className="font-bold mb-2 text-3xl">Resources</h1>
      <div className="flex mb-2 items-center justify-center">
        <button
          onClick={() => {
            navigate("/admin/resources/create");
          }}
          className="w-52 justify-center border-2 border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white rounded-md px-2 py-2 mr-2 duration-300 flex items-center"
        >
          Create Resource
        </button>
        <BlogTopicOptions setTopicName={setTopicName}></BlogTopicOptions>
        <div className="mb-4 w-full relative md:mx-20 mt-3">
          <input
            type="text"
            placeholder=""
            className="w-full px-4 py-2 pr-10 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchText}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <FaSearch
            onClick={() => setTitle(searchText)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
          />
        </div>
      </div>
      <Table
        columns={columns}
        dataSource={data?.content}
        loading={loading}
        pagination={{
          total: data?.totalElements,
          current: pageNumber,
          onChange: (page) => {
            setCurrentPage(page);
          },
          showSizeChanger: false,
        }}
      />
      <UpdateResourcesModal
        visible={updateModal}
        onClose={() => setUpdateModal(false)}
        resourceData={updateBlog}
      ></UpdateResourcesModal>
    </div>
  );
};

export default Resorces;
