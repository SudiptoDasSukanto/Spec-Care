import useFetch from "../../API Handle/useFetch";
import Render from "../../component/Editor-Render/Render";
import { Button } from "antd";
import { useNavigate, useParams } from "react-router-dom";

const ResourceDetails = () => {
  const { id } = useParams();
  const { data, loading } = useFetch(`/auth/findBlog/${id}`);
  const navigate = useNavigate();
  if (loading) return <div>Loading...</div>;
  //console.log(data);
  return (
    <div>
      <div className="w-full flex items-center justify-between mb-6">
        <h1 className="text-3xl  font-bold ">Resource Details</h1>
        <button className="border border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white rounded-md px-2 py-1 duration-300 flex justify-center " onClick={() => navigate("/admin/resources")}>
          Back
        </button>
      </div>
      <div className="w-full h-60">
        <img
          className="w-full h-full"
          src={data.coverPictureUrl}
          alt={data.title}
        />
      </div>
      <p className="text-xl font-bold mt-4"> {data.title}</p>
      <div className="flex items-center mt-2">
        {data.appuser_photo ? (
          <img
            className="rounded-full h-8 w-8 mr-2"
            src={data.appuser_photo}
            alt={data.appuser_name}
          />
        ) : (
          <div className="w-6 h-6 bg-teal-700 rounded-full text-white flex items-center justify-center mr-2">
            <span className="text-sm font-semibold">{"A"}</span>
          </div>
        )}
        <p className="text-sm font-medium">{data.appuser_name}</p>
      </div>

      <div className="px-10 py-5">
        <Render data={JSON.parse(data?.description) || []} />
      </div>
    </div>
  );
};

export default ResourceDetails;
