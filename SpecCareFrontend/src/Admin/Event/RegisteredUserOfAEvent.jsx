import { Table } from "antd";
import useFetch from "@/API Handle/useFetch";

const RegisteredUsersTable = ({ eventId }) => {
  const { data, loading }  = useFetch(`/auth/registeredUserForthatEvent?eventId=${eventId}`);

  
  const columns = [
    {
      title: "First Name",
      dataIndex: "firstName",
      key: "firstName",
    },
    {
      title: "Last Name",
      dataIndex: "lastName",
      key: "lastName",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Contact Number",
      dataIndex: "contactNo",
      key: "contactNo",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
    },
  ];

  return (
    <div>
      <h1 className="my-10 text-center font-semibold">Registered Users for this Event</h1>
      <Table
        columns={columns}
        dataSource={data}
        loading={loading}
        rowKey={(record) => record.id}
      />
    </div>
  );
};

export default RegisteredUsersTable;
