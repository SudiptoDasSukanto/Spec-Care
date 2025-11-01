import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useFetch from "../API Handle/useFetch";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { toast } from "react-toastify";
import Render from "@/component/Editor-Render/Render";

const BlogDetails = () => {
  const { id } = useParams();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { data: blog, loading: blogLoading } = useFetch(`/auth/findBlog/${id}`);
  const { data: commentData, loading: commentLoading } = useFetch(
    `/auth/comment/${id}`
  );

  useEffect(() => {
    if (commentData) {
      setComments(commentData);
    }
  }, [commentData]);

  const handleCommentSubmit = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.id) {
      toast.error("User not logged in");
      return;
    }

    setIsSubmitting(true);
    try {
      if (!newComment) return;
      const response = await axios.post(
        `${import.meta.env.VITE_Backend}/auth/addcomment`,
        {
          blogId: id,
          commenterId: user.id,
          comment: newComment,
        }
      );

      if (response.data) {
        const newCommentData = {
          id: response.data.id,
          comment: newComment,
          commenterName: user.firstName + " " + user.lastName,
          commenterDp: user.dp,
        };
        setComments((prevComments) => [...prevComments, newCommentData]);
        setNewComment("");
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.error("Error adding comment:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (blogLoading || commentLoading) {
    return (
      <div className="max-w-4xl mx-auto my-10 p-6 bg-white rounded-lg shadow-md animate-pulse">
        <div className="h-8 bg-gray-300 rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-gray-300 rounded w-1/2 mb-6"></div>
        <div className="h-64 bg-gray-300 rounded mb-6"></div>
        <div className="space-y-2">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="h-4 bg-gray-300 rounded w-full"></div>
          ))}
        </div>
        <div className="mt-8">
          <div className="h-6 bg-gray-300 rounded w-1/4 mb-4"></div>
          {[...Array(2)].map((_, index) => (
            <div key={index} className="flex items-center space-x-4 mb-4">
              <div className="h-10 w-10 bg-gray-300 rounded-full"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-300 rounded w-1/4 mb-2"></div>
                <div className="h-3 bg-gray-300 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  const renderProfile = (imageLink, name, size = 10) => {
    if (imageLink) {
      return (
        <img
          src={imageLink}
          alt={name}
          className={`h-${size} w-${size} rounded-full`}
        />
      );
    }
    return (
      <div
        className={`h-${size} w-${size} rounded-full flex items-center justify-center bg-teal-700`}
      >
        <p className="text-white">{name[0]}</p>
      </div>
    );
  };
  return (
    <div className="max-w-4xl mx-auto my-10 p-6 bg-white rounded-lg shadow-md">
      <div className="w-full flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold ">{blog?.title}</h1>
        <button className="px-4 py-1 bg-rose-500 text-white rounded-md hover:bg-rose-400 transition duration-300"
         onClick={()=>navigate(-1)}>
          Back
        </button>
      </div>
      <div className="flex items-center space-x-3 mb-4">
        {renderProfile(blog?.appuser_photo, blog?.appuser_name)}
        <div className="text-black ">{blog?.appuser_name}</div>
      </div>
      <img
        src={blog?.coverPictureUrl}
        alt={blog?.title}
        className="w-full h-auto mb-6 rounded-lg"
      />
      <div className="px-4">
        <Render data={JSON.parse(blog?.description) || []} />
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Comments</h2>
        {comments.map((comment) => (
          <div key={comment.id} className="mb-4 p-4 bg-gray-100 rounded-lg">
            <div className="flex items-center space-x-3 mb-4">
              {renderProfile(comment?.commenterDp, comment?.commenterName, 8)}
              <div className="text-black ">{comment?.commenterName}</div>
            </div>
            <p className="text-gray-700">{comment.comment}</p>
          </div>
        ))}
        <div className="mt-6">
          <h3 className="text-xl font-semibold mb-2">Add a comment</h3>
          <div className="flex items-start space-x-4">
            <Input
              type="text"
              placeholder="Write your comment..."
              className="flex-grow"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              disabled={isSubmitting}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleCommentSubmit();
                }
              }}
            />
            <button
              className={`px-4 py-2 bg-rose-400 text-white rounded-md hover:bg-rose-500 transition duration-300 ${
                isSubmitting ? "opacity-50 cursor-not-allowed" : ""
              }`}
              type="submit"
              onClick={handleCommentSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Posting..." : "Post"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
