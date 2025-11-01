import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Home";
import PrivateRoute from "./PrivateRoute";
import Profile from "./Profile/Profile";
import Events from "./Event/Event";
import Dashboard from "./Admin/Dashboard";
import DashboardStat from "./Admin/DashboardStat";
import CreateEvent from "./Admin/Event/CreateEvent";
import CreateResources from "./Admin/Resources/CreateResources";
import EventList from "./Admin/Event/EventList";
import EventDetails from "./Admin/Event/EventDetails";
import Resorces from "./Admin/Resources/Resorces";
import UserList from "./Admin/User/UserList";
import ResourceDetails from "./Admin/Resources/ResourceDetails";
import About from "./About";
import UserEventDetails from "./Event/UserEventDetails";
import Blogs from "./Blog/Blogs";
import BlogDetails from "./Blog/BlogDetails";
import Therapist from "./Therapist/Therapist";
import ChatPage from "./Chat/ChatPage";
import History from "./History/History";
import HomeContent from "./HomeContent";
import Recomended from "./Therapist/Recomended";
import TherapistProfile from "./Therapist/TherapistProfile";
import UpdateEvent from "./Admin/Event/UpdateEvent";
import Contact from "./Contact";
import Message from "./Admin/Message/Message";
import Options from "./Admin/Options/Options";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home></Home>,
    children:[
      {
        path: "/",
        element: <HomeContent></HomeContent>
      },
      {
        path: "/profile",
        element: <PrivateRoute><Profile></Profile></PrivateRoute>,
      },
      {
        path:'/event',
        element:<Events></Events>
      },
      {
        path: "/event/:id",
        element: <PrivateRoute><UserEventDetails></UserEventDetails></PrivateRoute>,
      },
      {
        path:'/about',
        element:<About></About>
      },
      {
        path:'/blog',
        element:<Blogs></Blogs>
      },
      {
        path: "/blog/:id",
        element: <PrivateRoute><BlogDetails></BlogDetails></PrivateRoute>,
      },
      {
        path:'/professional',
        element:<Therapist></Therapist>
      },
      {
        path:'/professional/:id',
        element:<TherapistProfile></TherapistProfile>
      },
      {
        path:'/recommendations',
        element: <PrivateRoute><Recomended></Recomended></PrivateRoute>,
      },
      {
        path: "/chat",
        element: <PrivateRoute><ChatPage></ChatPage></PrivateRoute>,
      },
      {
        path: "/history",
        element: <History></History>,
      },
      {
        path:'/contact',
        element:<Contact></Contact>
      }
    ]
  },
  {
    path: "/admin",
    element: <PrivateRoute><Dashboard></Dashboard></PrivateRoute>,
    children:[
      {
        path: "/admin",
        element: <DashboardStat></DashboardStat>,
      },
      {
        path: "/admin/create-event",
        element: <CreateEvent></CreateEvent>,
      },
      {
        path: "/admin/event",
        element: <EventList></EventList>,
      },
      {
        path: "/admin/create-resources",
        element: <CreateResources></CreateResources>,
      },
      {
        path: "/admin/event/:id",
        element: <EventDetails></EventDetails>,
      },
      {
        path: "/admin/update-event/:eventId",
        element: <UpdateEvent></UpdateEvent>,
      },
      {
        path: "/admin/resources",
        element: <Resorces></Resorces>,
      },
      {
        path: "/admin/resources/:id",
        element: <ResourceDetails></ResourceDetails>
      },
      {
        path: "/admin/resources/create",
        element: <CreateResources></CreateResources>,
      },
      {
        path: "/admin/users",
        element: <UserList></UserList>,
      },
      {
        path: "/admin/message",
        element: <Message></Message>,
      },
      {
        path: "/admin/options",
        element: <Options></Options>,
      }
    ]
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
