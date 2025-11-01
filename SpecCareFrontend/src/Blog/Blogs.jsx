import { useEffect, useState } from "react";
import useFetch from "../API Handle/useFetch";
import Pagination from "../component/Pagination";
import BlogCard from "./BlogCard";
import Typewriter from "@/Therapist/Typewriter";
import { FaSearch } from "react-icons/fa";
import BlogTopicOptions from "@/component/BlogTopicOptions";
import CreateBlogModal from "./CreateBlogModal";
import TherapistBlogTable from "./TherapistBlogTable";

const Blogs = () => {
  const user = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;
  const [pageNumber, setPageNumber] = useState(1);
  const [title, setTitle] = useState("");
  const [searchText, setSearchTerm] = useState("");
  const [topicName, setTopicName] = useState("");
  const [activeTab, setActiveTab] = useState("Blog");
  const [isOpenModal, setIsOpenModal] = useState(false);

  const [url, setURL] = useState(
    `/auth/getPublishedBlogsByTypeAndTitle?page=${
      pageNumber - 1
    }&types=${topicName}&title=${title}`
  );

  const { data: blogs, loading ,refetch } = useFetch(url);
  useEffect(() => {
    let baseUrl = `/auth/getPublishedBlogsByTypeAndTitle?page=${
      pageNumber - 1
    }&types=${topicName}&title=${title}`;
    if (activeTab === "My Blog" && user && user?.role === "THERAPIST") {
      baseUrl = `/auth/findBlogByCreaterId/${user.id}`;
    }

    setURL(baseUrl);
  }, [pageNumber, topicName, title, activeTab, user]);

  const LoadingSkeclaton = () => {
    return (
      <div className="md:max-w-screen-xl mx-auto my-10 pt-5">
        <div className="grid mx-4 md:mx-0 md:grid-cols-2 gap-5 mb-20">
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden flex animate-pulse"
            >
              <div>
                <div className="bg-gray-300 w-60 h-48 mb-4 object-cover"></div>
              </div>
              <div className="p-4 flex flex-col justify-between">
                <div>
                  <div className="h-6 bg-gray-300 w-40 mb-2 rounded"></div>
                  <div className="flex items-center mb-4">
                    <div className="bg-gray-300 w-10 h-10 rounded-full mr-3"></div>
                    <div className="h-4 bg-gray-300 w-24 rounded"></div>
                  </div>
                </div>
                <div className="bg-gray-300 h-10 w-32 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  return (
    <div className="md:max-w-screen-xl mx-auto my-4">
      <div className="p-5 text-center">
        {/* <h2 className="text-4xl text-rose-400 font-bold mb-4 ">Blogs</h2> */}

        {/* Tab Options */}
        <div className="flex justify-center mb-6">
          <button
            className={`px-6 py-2 rounded-l-lg ${
              user?.role !== "THERAPIST" ? "rounded-r-lg" : ""
            } transition-all duration-300 ${
              activeTab === "Blog" ? "bg-rose-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setActiveTab("Blog")}
          >
            Blog
          </button>
          {user?.role === "THERAPIST" && (
            <>
              <button
                className={`px-6 py-2 rounded-r-lg transition-all duration-300  ${
                  activeTab === "My Blog"
                    ? "bg-rose-500 text-white"
                    : "bg-gray-200"
                }`}
                onClick={() => setActiveTab("My Blog")}
              >
                My Blog
              </button>
              <CreateBlogModal
                open={isOpenModal}
                onClose={() => setIsOpenModal(false)}
              ></CreateBlogModal>
            </>
          )}
        </div>

        {loading ? (
          <LoadingSkeclaton></LoadingSkeclaton>
        ) : (
          <>
            <div className="flex  mb-10 items-center justify-center w-full ">
              {activeTab === "My Blog" && (
                <button
                  onClick={() => setIsOpenModal(true)}
                  className=" rounded-lg w-56 mr-3 px-4 py-2 border font-medium text-rose-500  border-rose-800 hover:bg-rose-500 hover:text-white transform duration-300"
                >
                  Write a Blog
                </button>
              )}
              <BlogTopicOptions setTopicName={setTopicName}></BlogTopicOptions>
              <div className="mb-4 w-full relative md:mx-20 mt-3">
                <input
                  type="text"
                  placeholder=""
                  name="search"
                  className="w-full px-4 py-2 pr-10 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={searchText}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                  }}
                />
                <FaSearch
                  onClick={() => setTitle(searchText)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                />
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  {!searchText && (
                    <Typewriter
                      text={"Blog Title (e.g., What is autism)"}
                    ></Typewriter>
                  )}
                </span>
              </div>
            </div>
            <div>
              {(activeTab === "My Blog" && blogs) ? (
                <TherapistBlogTable initialData={blogs.content } refetch={refetch}></TherapistBlogTable>
              ) : (
                <div className="grid mx-4 md:mx-0 md:grid-cols-2 grid-cols-1 gap-10 mb-20">
                  {blogs?.content.map((blog) => (
                    blog.publish && <BlogCard key={blog.id} blogData={blog} />
                  ))}
                </div>
              )}
            </div>

            <Pagination
              currentPage={pageNumber}
              totalPages={blogs?.totalPages || 1}
              setPageNumber={setPageNumber}
              mainColor={`#fb7185`}
            ></Pagination>
          </>
        )}
      </div>
    </div>
  );
};

export default Blogs;
