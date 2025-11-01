import { Button, Form, Input, message, Modal, Select, Table } from "antd";
import useFetch from "../../API Handle/useFetch";
import { useEffect, useState } from "react";
import { IoMdPersonAdd } from "react-icons/io";

const UserList = () => {
  const [pageNumber, setCurrentPage] = useState(1)
  const [url , setURL ]= useState(`/auth/getAllUsers?page=${pageNumber-1}&role=""&name=""`);
  const {  data,loading,refetch} = useFetch(url);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [roleName, setRoleName] = useState("");
  const [createloading , setCreateLoading] =  useState(false);

  useEffect(() => {
    let newURL = `/auth/getAllUsers?page=${pageNumber - 1}`;
      newURL += `&role=${roleName}`;
      newURL += `&name=${encodeURIComponent(searchText)}`;
      setURL(newURL);
  }, [pageNumber, searchText, roleName]);
  const handleCancel = () => {
    setIsModalVisible(false);
  };
  const onFinish = async (values) => {
    try {
      setCreateLoading(true);
      console.log(values)
      const response = await fetch(`${import.meta.env.VITE_Backend}/auth/registerAdmin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: values.firstname,
          lastName: values.lastname,
          email: values.email,
          password: values.password,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create admin profile");
      }

      //const data = await response.json();
      //console.log("Admin profile created successfully:", data);
      setIsModalVisible(false);
      refetch();
      message.success("Admin account created successfully!");
      
    } catch (error) {
      console.error("Error creating admin profile:", error);
    }
    setCreateLoading(false)
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "firstName",
      render: (firstName, record) => `${firstName} ${record.lastName}`,
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Role",
      dataIndex: "role",
    },
    {
      title: "Contact",
      dataIndex: "contactNo",
    },
  ];
  return (
    <div>
      <h1 className="text-3xl my-4 font-bold text-center"> User List</h1>
      <div className=" grid md:grid-cols-3 md:mx-20 mx-4 mb-5 gap-y-4 md:gap-y-1">
        <Select
          placeholder="Filter by role"
          className="w-full md:w-60"
          onChange={(value) => setRoleName(value)}
        >
          <Select.Option value="">All Roles</Select.Option>
          <Select.Option value="ADMIN">Admin</Select.Option>
          <Select.Option value="USER">User</Select.Option>
          <Select.Option value="THERAPIST">Therapist</Select.Option>
        </Select>
        <Input.Search
          placeholder="Search by name"
          onChange={(e) => setSearchText(e.target.value)}
          className="w-full"
        />
        <button
          onClick={() => setIsModalVisible(true)}
          className="sm:w-36 text-lg md:w-60 w-full ml-auto border justify-center border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white rounded-md px-2 py-1 duration-300 flex items-center"
        >
          <IoMdPersonAdd  className="mr-2 "/>
          Add Admin
        </button>
      </div>
      <Modal
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        className="max-w-md mx-auto"
      >
        <p className="text-2xl font-bold text-center">Add Admin</p>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="firstname"
            label="First Name"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="lastname"
            label="Last Name"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true },
              { min: 8, message: 'Password must be at least 8 characters long' },
              {
                pattern: /^(?=.*[a-z])/,
                message: 'Password must contain at least one lowercase letter',
              },
              {
                pattern: /^(?=.*[A-Z])/,
                message: 'Password must contain at least one uppercase letter',
              },
              {
                pattern: /^(?=.*\d)(?=.*[@$!%*?&])/,
                message: 'Password must contain at least one number and one special character',
              },
            ]}
          >
            <Input.Password />
          </Form.Item>
          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            dependencies={['password']}
            rules={[
              { required: true },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('The two passwords do not match'));
                },
              }),
            ]}
          >
            <Input.Password />
          </Form.Item>
          <button className="w-full border border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white rounded-md px-2 py-1 duration-300 flex justify-center " loading={createloading}>
            {loading ? 'Creating...' : 'Create Admin Account'}
          </button>
        </Form>
      </Modal>
      <div className="md:mx-20  md-4 border-2 rounded-xl">
        <Table 
          columns={columns} 
          dataSource={data?.content} 
          loading={loading}
          pagination={{
            total: data?.totalElements,
            current: pageNumber,
            onChange: (page) => setCurrentPage(page),
            showSizeChanger: false,
          }}
        />
      </div>
    </div>
  );
};

export default UserList;
