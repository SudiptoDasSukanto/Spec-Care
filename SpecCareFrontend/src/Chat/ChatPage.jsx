import {  useEffect, useState } from "react";
import { ChatContainer } from "./ChatContainer";
import SockJS from "sockjs-client";
import { over } from "stompjs";
import useFetch from "../API Handle/useFetch";
import { ChatWithAI } from "./ChatWithAI";
import Loading from "../component/Loading";
var stompClient = null;
function getCurrentTimeFormatted() {
  const now = new Date();

  // Get components of the date
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, "0"); // Months are zero-based
  const day = String(now.getUTCDate()).padStart(2, "0");
  const hours = String(now.getUTCHours()).padStart(2, "0");
  const minutes = String(now.getUTCMinutes()).padStart(2, "0");
  const seconds = String(now.getUTCSeconds()).padStart(2, "0");
  const milliseconds = String(now.getUTCMilliseconds()).padStart(3, "0");

  // Format to ISO 8601 with microsecond precision
  const formattedTime = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}.${milliseconds}000Z`;

  return formattedTime;
}

export default function ChatPage() {
  const userId = JSON.parse(localStorage.getItem('user')).id;
  const [mobileScreen, setMoblileScreen] = useState("");
  const [showChat, setShowChat] = useState({});
  const {data:chatPeople, loading, setData: setChatPeople} = useFetch(`/auth/chatList/${userId}`);
  const [lastSocketMessage, setLastSocketMessage] = useState(null);
  const sendPrivate = ({message,id}) => {
    if (message.length > 0) {
      if (stompClient) {
        let chatMessage = {
          receiverId: id,
          message: message,
          senderId: userId,
        };
        stompClient.send(
          "/app/private-message",
          {},
          JSON.stringify(chatMessage)
        );
      }
    }
  };

  // const onMessageReceived = (payload) => {
  //   const payloadData = JSON.parse(payload.body);
  //   console.log(payloadData);
  //   // switch (payloadData.status) {
  //   //   case "JOIN":
  //   //     if (payloadData.senderName != username) {
  //   //       if (!privateChats.get(payloadData.senderName)) {
  //   //         privateChats.set(payloadData.senderName, []);
  //   //         setPrivateChats(new Map(privateChats));
  //   //       }
  //   //     }
  //   //     break;
  //   //   case "LEAVE":
  //   //     if (payloadData.senderName != username) {
  //   //       if (privateChats.get(payloadData.senderName)) {
  //   //         privateChats.delete(payloadData.senderName);
  //   //         setPrivateChats(new Map(privateChats));
  //   //       }
  //   //     }
  //   //     break;
  //   //   case "MESSAGE":
  //   //     publicChats.push(payloadData);
  //   //     setPublicChats((prev) => [...prev, payloadData]);
  //   // }
  // };

  const onPrivateMessage = (payload) => {
    const payloadData = JSON.parse(payload.body);
    console.log(payloadData)
    console.log(chatPeople, chatPeople.find(item => item.userId == payloadData.senderId));
    if (chatPeople && showChat && chatPeople.find(item => item.userId == payloadData.senderId)) {
      if (showChat.id === payloadData.senderId) {
        console.log("Received message from current chat");
        setLastSocketMessage({receiverId:payloadData.senderId, message: payloadData.message, id: Math.random()*100 , timestamp: getCurrentTimeFormatted()});
      }
      setChatPeople(prev => prev.map(chat => 
        chat.userId === payloadData.senderId 
          ? {...chat, lastMessage: payloadData.message,isNew:true}
          : chat
      ));
    } else {
      console.log("Received message from new chat");
      setChatPeople([...chatPeople,payloadData]);
    }
  };
  const onError = (err) => {
    console.log("err=>", err);
  };
  //userJoin
  const userJoin = () => {
    let chatMessage = {
      senderName: userId,
      status: "JOIN",
    };

    stompClient.send("${import.meta.env.VITE_Backend}/app/message", {}, JSON.stringify(chatMessage));
  };
  // //userLeft
  // const userLeft = () => {
  //   let chatMessage = {
  //     senderName: userId,
  //     status: "LEAVE",
  //   };

  //   stompClient.send("/app/message", {}, JSON.stringify(chatMessage));
  // };

  const connect = () => {
    let sock = new SockJS(`${import.meta.env.VITE_Backend}/ws`);
    stompClient = over(sock);
    stompClient.connect({}, onConnect, onError);
  };
  const onConnect = () => {
    console.log("Connected");
    //stompClient.subscribe("/chatroom/public", onMessageReceived);
    stompClient.subscribe(`/user/${userId}/private`, onPrivateMessage);
    userJoin();
  };
  useEffect(() => {
    if (userId) {
      connect();
    }
  }, [userId]);

  if(loading)
    return (<Loading></Loading>)

  return (
    <div className="flex lg:mx-20 md:mx-10 flex-col md:flex-row mt-10 h-[70vh] ">
      {/* Sidebar/Menu */}
      <div
        className={`md:w-96 w-60 rounded-lg mx-10 md:ml-0 mr-4 border h-[90%] overflow-y-scroll custom-button overflow-x-hidden 
          ${mobileScreen === "chat" ? "block" : "hidden"} 
          md:block pr-4 pl-2 pt-2`} >
        {!loading && (
          <ul>
            <li>
              <div className="mb-4 p-2 bg-gray-100 rounded-md  cursor-pointer flex items-center" onClick={() => setShowChat({ display_name:"AI" })}>
                <div className="w-6 h-6 mr-4 bg-blue-500 rounded-full text-white flex items-center justify-center">
                  <p>AI</p>
                </div>
                <h3 className="font-bold py-2">AI Assistant</h3>
              </div>
            </li>
            {chatPeople?.map((person) => (
              <li key={person.userId} className={`mb-4 p-2 bg-gray-100 rounded-md cursor-pointer`} onClick=
              {
                ()=>setShowChat({display_name:person.name,id:person.userId, image:person.profilePicture })
              }>
                <div className="flex items-center mb-1">
                {
                    person.profilePicture ? (
                    <img
                      className="rounded-full h-6 w-6 mr-4 bg-cover"
                      src={person.profilePicture}></img>
                      ) : (
                      <div className="w-6 h-6 mr-4 bg-teal-700 rounded-full text-white  flex items-center justify-center">
                        <p>{person.name[0]}</p>
                      </div>)
                    }
                <h3 className="font-bold">{person.name}</h3>
                </div>
                <p className={`text-gray-600 ${person.isNew ? " font-semibold " :'text-sm'}`}>{person.lastMessage.length>=30? person.lastMessage.slice(0,30)+'...' : person.lastMessage}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
      {/* Chat Container */}
      <div
        className={`w-[90%] md:w-full h-[90%] 
          ${mobileScreen === "chat" ? "hidden" : "block"} 
          md:block mx-4 md:mx-0`}>
        {showChat?.display_name == "AI" ? (
          <ChatWithAI userId={userId}></ChatWithAI>
        ) : (
          <ChatContainer
            groupName={showChat?.display_name || ""}
            image={showChat.image}
            id={showChat?.id}
            userId={userId}
            sendPrivate={sendPrivate}
            lastSocketMessage={lastSocketMessage}
            setMoblileScreen={setMoblileScreen}
          ></ChatContainer>
        )}
      </div>
    </div>
  );
}
