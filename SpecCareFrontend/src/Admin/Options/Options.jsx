import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { message } from "antd";
import useFetch from "@/API Handle/useFetch";
import Loading from "@/component/Loading";

const Options = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    data: blogTypes,
    loading,
    refetch,
  } = useFetch("/auth/getAllBlogTypes");
  const [newBlogType, setNewBlogType] = useState("");
  const [editBlogType, setEditBlogType] = useState(null); // To hold the blog type being edited

  if (loading) return <Loading />;

  const handleAddBlogType = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/auth/addBlogType", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: newBlogType }),
      });

      if (!response.ok) {
        throw new Error("Failed to add blog type");
      }

      refetch();
      setNewBlogType("");
      setIsModalOpen(false);
      message.success("Blog type added successfully!");
    } catch (error) {
      console.error("Error adding blog type:", error);
      message.error("Failed to add blog type.");
    }
  };

  const handleEditBlogType = (blogType) => {
    setEditBlogType(blogType);
    setNewBlogType(blogType.name);
    setIsModalOpen(true);
  };

  const handleDeleteBlogType = async (blogTypeId) => {
    try {
      const response = await fetch(`/auth/deleteBlogType/${blogTypeId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete blog type");
      }

      refetch(); // Refetch to get updated blog types
      message.success("Blog type deleted successfully!");
    } catch (error) {
      console.error("Error deleting blog type:", error);
      message.error("Failed to delete blog type.");
    }
  };

  return (
    <div>
      <div className="flex  mb-4 mr-4 justify-center items-center">
        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-teal-700 text-white mb-4 w-[20%] mr-4"
        >
          Add Blog Type
        </Button>

        <select className="mb-4 border rounded p-2 w-[50%]" defaultValue="">
          <option value="" disabled>
            Select Blog Type
          </option>
          {blogTypes?.map((blogType) => (
            <option key={blogType.id} value={blogType.id}>
              {blogType.name}
            </option>
          ))}
        </select>
      <div className="flex items-center mx-4 space-x-2">
        <Button
          onClick={() => handleEditBlogType()}
          className="bg-teal-700 text-white "
        >
          Edit
        </Button>
        <Button
          onClick={() => handleDeleteBlogType()}
          className="bg-red-600 text-white"
        >
          Delete
        </Button>
      </div>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleAddBlogType}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right text-black">
                    Blog Type Name
                  </Label>
                  <Input
                    id="name"
                    className="col-span-3"
                    value={newBlogType}
                    onChange={(e) => setNewBlogType(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <Button type="submit">Save Type Name</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Options;
