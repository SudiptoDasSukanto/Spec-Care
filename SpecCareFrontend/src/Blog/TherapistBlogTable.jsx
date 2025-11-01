import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
  TableHead,
} from "@/components/ui/table";
import { useState } from "react";
import { FiEdit, FiTrash2, FiEye } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import CreateBlogModal from "./CreateBlogModal";

export default function TherapistBlogTable({ initialData, refetch }) {
  const [data, setData] = useState(initialData);
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [sortConfig, setSortConfig] = useState({
    key: "title",
    direction: "asc",
  });
  const [editBlog, setEditBlog] = useState(null);
  const navitgate = useNavigate();
  const handleSort = (key) => {
    const direction =
      sortConfig.key === key && sortConfig.direction === "asc" ? "desc" : "asc";
    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });
    setSortConfig({ key, direction });
    setData(sortedData);
  };

  const handleEdit = (record) => {
    console.log("Edit", record);
    setIsOpenModal(true);
    setEditBlog(record);
    // Implement your edit logic here
  };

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
        `${import.meta.env.VITE_Backend}/auth/deleteBlog/${recordToDelete}`
      );
      if (response.status === 200) {
        toast.success("Resource deleted successfully!");
        setData((prev) => prev.filter((item) => item.id != recordToDelete));
      } else {
        toast.error("Failed to delete resource. Please try again.");
      }
    } catch (error) {
      console.error("Error deleting resource:", error);
      toast.error("An error occurred while deleting the resource.");
    }
  };

  return (
    <div className="p-4 w-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead
              onClick={() => handleSort("title")}
              className="cursor-pointer"
            >
              Title{" "}
              {sortConfig.key === "title" &&
                (sortConfig.direction === "asc" ? "↑" : "↓")}
            </TableHead>
            <TableHead>Cover Picture</TableHead>
            <TableHead>Types</TableHead>
            <TableHead>Published Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="text-start">
          {data.map((record) => (
            <TableRow key={record.id}>
              <TableCell>{record.title}</TableCell>
              <TableCell>
                <img
                  src={record.coverPictureUrl}
                  alt={record.title}
                  className="w-16 h-16 object-cover rounded-md"
                />
              </TableCell>
              <TableCell>{record.types}</TableCell>
              <TableCell>
                {record.publish ? (
                  <p className=" text-green-600">Published</p>
                ) : (
                  <p className="text-red-500">Unpublished</p>
                )}
              </TableCell>
              <TableCell className="flex space-x-2">
                <Button
                  variant="outline"
                  className="flex py-2 font-normal border border-[#17784b] bg-[#17784b] text-white hover:text-[#17784b]"
                  size="sm"
                  onClick={() => handleEdit(record)}
                >
                  <FiEdit className="mr-1" /> Edit
                </Button>
                <Button
                  variant="outline"
                  className="flex py-2 font-normal border border-red-700 bg-red-700 text-white hover:text-red-700"
                  size="sm"
                  onClick={() => showDeleteConfirm(record)}
                >
                  <FiTrash2 className="mr-1" /> Delete
                </Button>
                <Button
                  variant="outline"
                  className="flex py-2 font-normal border border-[#17784b] bg-[#17784b] text-white hover:text-[#17784b]"
                  size="sm"
                  onClick={() => navitgate(`${record.id}`)}
                >
                  <FiEye className="mr-1" /> View
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {isOpenModal && (
        <CreateBlogModal
          open={isOpenModal}
          onClose={() => setIsOpenModal(false)}
          blogData={editBlog}
          refetch={refetch}
        ></CreateBlogModal>
      )}
    </div>
  );
}
