import { Link, Outlet } from "react-router-dom";
import {
  UserOutlined,
  BookOutlined,
  OrderedListOutlined,
  DashboardOutlined,
  BackwardOutlined,
} from "@ant-design/icons";
import { MdOutlineMessage } from "react-icons/md";
import { IoOptionsSharp } from "react-icons/io5";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { CiLogout } from "react-icons/ci";
import { Layout, Menu, theme } from "antd";
const { Header, Content, Footer, Sider } = Layout;
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
const itemsList = {
  Admin: [
    {
      icon: <DashboardOutlined />,
      label: "Dashboard",
      link: "/admin",
    },
    {
      icon: <OrderedListOutlined />,
      label: "Event",
      link: "/admin/event",
    },
    {
      icon: <BookOutlined />,
      label: "Resources",
      link: "/admin/resources",
    },
    {
      icon: <UserOutlined />,
      label: "Users",
      link: "/admin/users",
    },
    {
      icon: <MdOutlineMessage />,
      label: "Contact Query",
      link: "/admin/message",
    },
    {
      icon: <IoOptionsSharp />,
      label: "Options",
      link: "/admin/options",
    },
    {
      icon: <BackwardOutlined />,
      label: "Back to Home",
      link: "/",
    },
  ],
};
const Dashboard = () => {
  const [user,setUser]=useState({});
  const [loading,setLoading]=useState(false);
  const navigate = useNavigate();

  useEffect(()=>{
    setLoading(true);
    const user=localStorage.getItem("user");
    setUser(JSON.parse(user));
    setLoading(false);
  },[])

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  function renderAvatar() {
    if (user?.dp) {
      return (
        <div>
          {" "}
          <img
            src={user?.dp}
            alt="avatar"
            className="rounded-full w-10 h-10"
          />
        </div>
      );
    } else {
      const initial = user?.firstName?.charAt(0)?.toUpperCase();
      return (
        <div
          className={`w-10 h-10 rounded-full bg-[#216a70] flex items-center justify-center text-2xl text-white`}
        >
          {initial}
        </div>
      );
    }
  }
  const handleLogoutInCode = async () => {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      navigate("/");
      toast.success("LogOut Successfully");
  };
  return (
    <div>
      <ToastContainer
        position="top-center"
        autoClose={1000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition:Bounce
      />
      <Layout className=" min-h-screen text-gray-100">
        <Sider
          breakpoint="lg"
          collapsedWidth="0"
          onBreakpoint={(broken) => {
            console.log(broken);
          }}
          onCollapse={(collapsed, type) => {
            console.log(collapsed, type);
          }}
        >
          <div className="flex flex-col justify-between h-full">
            <div className="p-4">
              <div className="flex items-center mb-5">
                {renderAvatar()}
                <div className="ml-2">
                  <p className="font-bold">
                    {!loading ? user?.firstName + " " + user?.lastName : "Loading..."}
                  </p>
                  <p >{user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1).toLowerCase() : ''}</p>
                </div>
              </div>
              <div className="demo-logo-vertical" />
              <Menu
                theme="dark"
                mode="inline"
                defaultSelectedKeys={[location.pathname]}
                className="custom-menu font-semibold"
              >
                {itemsList["Admin"].map((item, index) => (
                  <Menu.Item
                    key={index + 1}
                    icon={item.icon}
                    className="custom-menu-item"
                  >
                    <Link to={item.link}>{item.label}</Link>
                  </Menu.Item>
                ))}
              </Menu>
            </div>
            <div className="p-4">
              <div className="flex justify-center  font-medium items-center">
                <CiLogout></CiLogout>
                <button className=" ml-2 btn" onClick={handleLogoutInCode}>
                  Logout
                </button>
              </div>
            </div>
          </div>
        </Sider>
        <Layout>
          <Header
            style={{
              padding: "10px",
              background: colorBgContainer,
            }}
          >
            <div className=" flex items-center justify-between mx-10">
              <img className=" w-28 h-10" src="/logo.png"></img>
              <p className="text-gray-600 font-bold text-xl text-end">SpecCare</p>
            </div>
            
          </Header>
          <Content
            style={{
              margin: "24px 16px 0",
            }}
            className="flex"
          >
            <div
              style={{
                padding: 24,

                background: colorBgContainer,
                borderRadius: borderRadiusLG,
              }}
              className=" flex-grow "
            >
              <Outlet></Outlet>
            </div>
          </Content>
          <Footer
            style={{
              textAlign: "center",
            }}
          >
            ©{new Date().getFullYear()} All rights reserved by SpecCare Limited
          </Footer>
        </Layout>
      </Layout>
    </div>
  );
};

export default Dashboard;
