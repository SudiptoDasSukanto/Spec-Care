import { useState, useEffect } from "react";
import { PlusOutlined } from "@ant-design/icons";
import { uploadImage } from "../API Handle/uploadImage";
import axios from "axios";
import Editor from "@/component/Editor-Render/Editor";
import { toast } from "react-toastify";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button, Upload } from "antd";

const CreateBlogModal = ({ open, onClose, blogData = null ,refetch}) => {
  const [form, setForm] = useState({
    title: "",
    types: "",
    description: "",
    coverPictureUrl: "",
  });
  const [loading, setLoading] = useState(false);
  const [fileList, setFileList] = useState([]);
  const [editorContent, setEditorContent] = useState("");
  const [isChanged, setIsChanged] = useState(false);
  const [badWordError, setBadWordError] = useState("");

  useEffect(() => {
    if (blogData) {
      // Pre-fill the form with blog data if editing
      setForm({
        title: blogData.title || "",
        types: blogData.types || "",
        description: blogData.description || "",
        coverPictureUrl: blogData.coverPictureUrl || "",
      });
      setEditorContent(blogData.description || "");
      setFileList(
        blogData.coverPictureUrl
          ? [
              {
                uid: "-1",
                name: "cover.jpg",
                status: "done",
                url: blogData.coverPictureUrl,
              },
            ]
          : []
      );
    }
  }, [blogData]);

  const handleFileChange = ({ fileList: newFileList }) => setFileList(newFileList);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setBadWordError("");
    try {
      let urlName = form.coverPictureUrl;
      if (fileList[0]?.originFileObj) {
        urlName = await uploadImage(fileList[0].originFileObj);
        if (!urlName) return;
      }

      const payload = {
        title: form.title,
        description: isChanged ? JSON.stringify(editorContent) : blogData?.description ,
        coverPictureUrl: urlName,
        types: form.types,
        type:form.types,
        id: JSON.parse(localStorage.getItem("user")).id,
      };

      let response;
      if (blogData) {
        // Update existing blog
        response = await axios.put(
          `${import.meta.env.VITE_Backend}/auth/updateBlog?id=${blogData.id}`,
          payload
        );
      } else {
        // Create new blog
        response = await axios.post(
          `${import.meta.env.VITE_Backend}/auth/addBlog`,
          payload
        );
      }

      if (response.data.statusCodeValue === 200) {
        if (response.data.message === "Blog contains inappropriate content") {
          setBadWordError("Blog contains inappropriate content");
          return;
        } else {
          toast(blogData ? "Blog updated successfully!" : "Blog created successfully!");
          setForm({ title: "", types: "", description: "", coverPictureUrl: "" });
          setFileList([]);
          setEditorContent("");
          onClose();
          refetch(); 
        }
      } else {
        toast(blogData ? "Failed to update blog. Please try again." : "Failed to create blog. Please try again.");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose} className="">
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{blogData ? "Update Blog" : "Create Blog"}</DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="  space-y-6 h-[600px]  overflow-y-scroll pr-2 px-2"
        >
          {/* Title Input */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-1">
              Title
            </label>
            <Input
              id="title"
              placeholder="Enter blog title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          {/* Blog Type Select */}
          <div>
            <label htmlFor="types" className="block text-sm font-medium mb-1 ">
              Blog Type
            </label>
            <Select
              value={form.types}
              onValueChange={(value) => setForm({ ...form, types: value })}
              required
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select blog type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Autism Awareness">Autism Awareness</SelectItem>
                <SelectItem value="Early Intervention">Early Intervention</SelectItem>
                <SelectItem value="Sensory Sensitivities">Sensory Sensitivities</SelectItem>
                <SelectItem value="Social Challenges">Social Challenges</SelectItem>
                <SelectItem value="Myths & Misconceptions">Myths & Misconceptions</SelectItem>
                <SelectItem value="Autism in Adulthood">Autism in Adulthood</SelectItem>
                <SelectItem value="Education">Education</SelectItem>
                <SelectItem value="Parenting">Parenting</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Description Editor */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium">
              Description
            </label>
            <Editor
              initialData={(blogData?.description && JSON.parse(blogData?.description)) || editorContent}
              setEditorContent={setEditorContent}
              setIsChanged={setIsChanged}
            />
          </div>

          {/* Cover Image Upload */}
          <div>
            <label htmlFor="cover" className="block text-sm font-medium">
              Cover Image
            </label>
            <Upload
              listType="picture-card"
              fileList={fileList}
              beforeUpload={() => false}
              onChange={handleFileChange}
              showUploadList={{ showRemoveIcon: true }}
            >
              {fileList.length < 1 && (
                <div className="flex items-center justify-center">
                  <PlusOutlined />
                  <span className="ml-2">Upload Cover Image</span>
                </div>
              )}
            </Upload>
          </div>
          {badWordError && <p className="text-red-500 italic ">{badWordError}</p>}
          {/* Submit Button */}
          <Button
            type="submit"
            loading={loading}
            onClick={handleSubmit}
            className="w-full bg-teal-700 text-white"
          >
            {blogData ? "Update Blog" : "Create Blog"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateBlogModal;
