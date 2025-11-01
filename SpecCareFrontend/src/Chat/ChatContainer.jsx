import { useState, useEffect, useRef } from "react";
import { IoSend } from "react-icons/io5";
import { IoCaretBack } from "react-icons/io5";
import { toast } from "react-toastify";
import { MdOutlineTranslate } from "react-icons/md";
import axios from "axios";
import { MdDeleteForever } from "react-icons/md";
import PropTypes from "prop-types";

const API_KEY = "AIzaSyD3j-UrEb_qc48Hyb7Oja0alIR1lHHiqp8";
const API_URL = "https://translation.googleapis.com/language/translate/v2";
const handleTranslate = async (text) => {
  const response = await axios.post(`${API_URL}?key=${API_KEY}`, {
    q: text,
    target: "bn",
  });
  return response.data.data.translations[0].translatedText.replace(
    /&quot;/g,
    `"`
  );
};
const messagesData = {
  total: 0,
  last_page: 1,
  last_message_id: "1a9f2cee-5df8-4b19-9e4f-c0fe60e4c731",
  messages: [],
};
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

export const ChatContainer = ({
  groupName,
  image,
  id,
  userId,
  sendPrivate,
  lastSocketMessage,
  setMoblileScreen,
}) => {
  const [chatData, setChatData] = useState({});
  const [oldChatData, setOldChatData] = useState({});
  const [loading, setLoading] = useState(false);
  const [newMessage, setNewMessage] = useState("");
  const [lastPage, setLastPage] = useState(1);
  const [curPage, setCurPage] = useState(1);
  const chatContainerRef = useRef(null);
  const [showModal, setShowModal] = useState(false);
  const modalRef = useRef(null);
  const [messagesFromSocket, setMessagesFromSocket] = useState([]);
  useEffect(() => {
    setMessagesFromSocket([...messagesFromSocket, lastSocketMessage]);
  }, [lastSocketMessage]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setShowModal(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [modalRef]);

  const translateText = async (message, oldOne = false) => {
    try {
      const translatedText = await handleTranslate(message.message);
      if (oldOne) {
        const changeText = oldChatData.find((item) => item.id == message.id);
        const data = oldChatData.map((prev) => {
          if (prev.id == message.id) {
            return { ...changeText, message: translatedText };
          } else return prev;
        });
        setOldChatData(data);
      } else {
        const changeText = chatData.find((item) => item.id == message.id);
        const data = chatData.map((prev) => {
          if (prev.id == message.id) {
            return { ...changeText, message: translatedText };
          } else return prev;
        });
        setChatData(data);
      }
    } catch (error) {
      console.error("Translation failed:", error);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleMessageSubmit();
    }
  };

  const handlefetchMessage = async () => {
    let url = `${import.meta.env.VITE_Backend}/auth/chatHistory/${userId}/${id}?page=${
      curPage - 1
    }`;
    const res = await fetch(url);
    return await res.json();
  };

  // lazy loading of messages
  useEffect(() => {
    setLoading(true);
    curPage > 1 &&
      handlefetchMessage()
        .then((data) => {
          loadOldData(data);
          setLoading(false);
        })
        .catch((error) => {
          console.log(error);
          setCurPage(curPage - 1);
          setLoading(false);
        });
  }, [curPage]);

  const loadOldData = (data) => {
    console.log(data);
    console.log([...oldChatData, ...data.content]);
    setOldChatData([...oldChatData, ...data.content]);
  };

  useEffect(() => {
    const changePage = () => {
      setCurPage(Math.min(Math.max(curPage + 1, 2), lastPage));
      console.log(curPage);
    };

    const handleScroll = () => {
      if (
        Math.abs(
          chatContainerRef.current.scrollTop +
            chatContainerRef.current.scrollHeight -
            chatContainerRef.current.clientHeight
        ) < 10
      ) {
        console.log("Scrollbar is at the end (bottom).");
        changePage();
      }
    };

    const chatContainer = chatContainerRef.current;
    chatContainer.addEventListener("scroll", handleScroll);

    return () => {
      chatContainer.removeEventListener("scroll", handleScroll);
    };
  }, [curPage, lastPage]);

  useEffect(() => {
    setOldChatData([]);
    setMessagesFromSocket([]);
    setCurPage(1);
    setLastPage(1);
    setChatData(messagesData);
    setNewMessage("");
    setLoading(true);
    handlefetchMessage()
      .then((data) => {
        setChatData(data?.content);
        setLastPage(data?.totalPages);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, [groupName]);

  const RenderTextWithUrls = (text) => {
    // Check if the text is in Bangla
    const isBangla = (text) => {
      // Bangla Unicode range: \u0980-\u09FF
      const banglaRegex = /[\u0980-\u09FF]/;
      return banglaRegex.test(text);
    };

    if (isBangla(text)) {
      return <span>{text}</span>;
    }
    // Regular expression to match URLs
    const urlRegex =
      /(\b(https?|ftp|file):\/\/[-A-Z0-9+&@#/%?=~_|!:,.;]*[-A-Z0-9+&@#/%=~_|])/gi;

    // Function to split text into segments of URLs and normal text
    const splitText = (text) => {
      const parts = [];
      let match;

      // Use the regex to find URLs and split the text
      while ((match = urlRegex.exec(text)) !== null) {
        const url = match[0];
        const lastIndex = urlRegex.lastIndex;
        const startIndex = lastIndex - url.length;
        if (startIndex > 0) {
          parts.push({ type: "text", content: text.substring(0, startIndex) }); // Text before URL
        }
        parts.push({ type: "url", content: url }); // URL
        text = text.substring(lastIndex); // Remaining text after URL
        urlRegex.lastIndex = 0; // Reset lastIndex for the next iteration
      }

      if (text) {
        parts.push({ type: "text", content: text }); // Remaining text
      }

      return parts;
    };

    // Split the input text
    const parts = splitText(text);

    return (
      <div>
        {parts.map((part, index) =>
          part.type === "url" ? (
            <>
              <a
                key={index}
                href={part.content}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600"
              >
                {part.content}
              </a>{" "}
              <br />
            </>
          ) : (
            <span key={index}>{part.content}</span>
          )
        )}
      </div>
    );
  };

  const handleShowModal = async (id) => {
    setShowModal(id);
  };

  const profileImageDisplay = (image, name, size = 0) => {
    //console.log(image, name);
    if (image)
      return (
        <img
          src={image}
          className={`${
            size ? "w-14 h-14" : "w-8 h-8"
          } min-w-8 min-h-8 rounded-full`}
        ></img>
      );

    return (
      <div
        className={`${
          size ? "w-14 h-14" : "w-8 h-8"
        } min-w-8 min-h-8 bg-[#DDE6E5] text-black text-md flex items-center justify-center rounded-full`}
      >
        {name.substring(0, 2)}
      </div>
    );
  };

  const handleMessageSubmit = async () => {
    if (newMessage == "") return;
    setChatData([
      ...messagesFromSocket,
      {
        id: new Date().toDateString() + Math.random(),
        message: newMessage,
        timestamp: getCurrentTimeFormatted(),
        receiverId: id,
      },
      ...chatData,
    ]);
    setMessagesFromSocket([]);
    // scrollToBottom()
    const oldMessage = chatData;
    try {
      const temp = newMessage;
      setNewMessage("");
      sendPrivate({ message: temp, id: id });
    } catch (error) {
      toast.error("Failed to send message");
      console.log(error);
      setChatData(oldMessage);
    }
    setNewMessage("");
  };

  const handleDelete = async (id, oldOne = false) => {
    const oldMessage = oldOne ? oldChatData : chatData;
    if (oldOne) {
      console.log("Whats wrong")
      const deleteText = oldChatData.find((item) => item.id == id);
      const data = oldChatData.map((prev) => {
        if (prev.id == id) {
          return { ...deleteText, message: "This message is deleted" };
        } else return prev;
      });
      setOldChatData(data);
    } else {
      const deleteText = chatData.find((item) => item.id == id);
      const data = chatData.map((prev) => {
        if (prev.id == id) {
          return { ...deleteText, message: "This message is deleted" };
        } else return prev;
      });
      setChatData(data);
    }

    setShowModal(null);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_Backend}/auth/deleteMessage/${id}`,
        {
          method: "PUT",
        }
      );
      if (!res.ok) {
        oldOne ? setOldChatData(oldMessage) : setChatData(oldMessage);
        toast.error("");
      }
    } catch (error) {
      console.log(error);
      oldOne ? setOldChatData(oldMessage) : setChatData(oldMessage);
      toast.error("");
    }
  };
  return (
    <div className="w-full h-full flex flex-col border rounded-lg px-2">
      {/* {HEADER SECTION} */}
      <div className="px-2 lg:px-6 py-1.5 flex justify-start items-center border-b">
        <button
          onClick={() => setMoblileScreen("chat")}
          className="px-1 py-1 text-[#17784b] hover:bg-[#0F766E20] rounded-lg lg:hidden"
        >
          <IoCaretBack size={24} />
        </button>
        <button className="flex items-center hover:bg-slate-100 py-1.5 px-3 rounded-lg">
          <div className="rounded-full w-8 h-8 min-w-8 min-h-8 bg-[#17784b]">
            {profileImageDisplay(image, groupName)}
          </div>
          <h1 className="text-sm sm:text-sm md:text-md lg:text-lg ml-2">
            {groupName}
          </h1>
        </button>
        <div className="flex-grow"></div>
      </div>
      <div
        ref={chatContainerRef}
        className="flex-grow bg-white p-4 overflow-auto flex flex-col-reverse gap-4 my-1.5"
      >
        <>
          {
            /* Socket Messages [Real Time] */
            <div className="flex flex-col gap-4 w-full">
              {messagesFromSocket?.length > 0 &&
                messagesFromSocket?.map((message, index) => {
                  console.log(message);
                  const showDate = index === 0;

                  return (
                    <>
                      {showDate && (
                        <div className="text-center text-xs text-gray-600 mb-2">
                          {new Date(message.timestamp).toDateString()}
                        </div>
                      )}
                      {message?.message && message?.message !== "" ? (
                        <div
                          key={message.id}
                          className={`flex gap-2 "justify-start mr-[20%]"`}
                        >
                          <div
                            className={`px-4 py-2 rounded-lg flex items-end gap-2 shadow-sm ${"bg-teal-700 text-white"}`}
                          >
                            <h1 className="text-xs sm:text-sm md:text-md">
                              {RenderTextWithUrls(message.message)}
                            </h1>
                            <h6 className="text-[8px] md:text-[9px]">
                              {new Date(message.timestamp).toLocaleTimeString(
                                [],
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )}
                            </h6>
                          </div>
                        </div>
                      ) : (
                        <div
                          key={message.id}
                          className={`flex gap-2 ${"justify-end ml-[20%]"}`}
                        >
                          <div
                            className={`px-4 py-2 rounded-lg flex items-end gap-2 shadow-sm hover:bg-black hover:text-white ${"bg-teal-700 text-white"}`}
                          >
                            {/* <h1 className="text-xs sm:text-sm md:text-md">
                              {getAttachmentFromSocket(message.attachment)}
                            </h1> */}
                            <h6 className="text-[8px] md:text-[9px]">
                              {new Date(message.timestamp).toLocaleTimeString(
                                [],
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )}
                            </h6>
                          </div>
                        </div>
                      )}
                    </>
                  );
                })}
            </div>
          }
          {
            /* Initial Messages [Page - 1] */
            Array.isArray(chatData) &&
              chatData.map((message, index) => {
                const previousMessage =
                  chatData[index + 1] || oldChatData[0] || null;
                const showDate =
                  !previousMessage ||
                  new Date(previousMessage.timestamp).toDateString() !==
                    new Date(message.timestamp).toDateString();

                return (
                  <>
                    {message.types === "SYSTEM" ? (
                      <div className="mb-4 mt-2 mx-auto text-center text-xs lg:text-sm text-slate-700 bg-[#216a7010] px-8 py-2.5 rounded-xl">
                        <span className="font-bold">
                          New chat has been created.
                        </span>{" "}
                        <br />
                        Warm Regards, SpecCare
                      </div>
                    ) : (
                      <div
                        key={message.id}
                        className={`flex gap-2  ${
                          message.receiverId == id
                            ? "ml-[20%] justify-end"
                            : " justify-start mr-[20%]"
                        } `}
                      >
                        <div
                          className={` flex gap-2  ${
                            message.receiverId == id ? "" : "flex-row-reverse"
                          }`}
                        >
                          <div className="">
                            {showModal === message.id && (
                              <div
                                ref={modalRef}
                                className={`flex w-16 rounded-lg text-xl z-10 `}
                              >
                                <button
                                  className="px-0 py-2  rounded-lg  w-full text-[#17784b]"
                                  onClick={() => {
                                    translateText(message);
                                    setShowModal(null);
                                  }}
                                >
                                  <MdOutlineTranslate />
                                </button>
                                {message.receiverId == id && (
                                  <button
                                    className="px-0 py-2 w-full rounded-lg text-[#17784b]"
                                    onClick={() => handleDelete(message.id)}
                                  >
                                    <MdDeleteForever />
                                  </button>
                                )}
                              </div>
                            )}
                          </div>

                          <div
                            className={` ${
                              message.message == "This message is deleted" ||
                              message.types == "DELETED"
                                ? "bg-opacity-80 !important"
                                : ""
                            } cursor-pointer px-4 py-2 rounded-lg flex items-end gap-2 shadow-sm ${"bg-[#17784b] text-white"}`}
                            onClick={() => {
                              message.message == "This message is deleted" ||
                                message.types == "DELETED" ||
                                handleShowModal(message.id);
                            }}
                          >
                            {message.message == "This message is deleted" ||
                            message.types == "DELETED" ? (
                              <h1 className="text-xs italic sm:text-sm md:text-md">
                                This message is deleted
                              </h1>
                            ) : (
                              <h1 className="text-xs sm:text-sm md:text-md">
                                {RenderTextWithUrls(message.message)}
                              </h1>
                            )}
                            <h6 className="text-[8px] md:text-[9px]">
                              {new Date(message.timestamp).toLocaleTimeString(
                                [],
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )}
                            </h6>
                          </div>
                        </div>
                      </div>
                    )}
                    {showDate && (
                      <div className="text-center text-xs text-gray-600 mb-2">
                        {new Date(message.timestamp).toDateString()}
                      </div>
                    )}
                  </>
                );
              })
          }
          {Array.isArray(oldChatData) &&
            oldChatData.map((message, index) => {
              const previousMessage = oldChatData[index + 1] || null;
              const showDate =
                !previousMessage ||
                new Date(previousMessage.timestamp).toDateString() !==
                  new Date(message.timestamp).toDateString() ||
                oldChatData.length - 1 === index;

              return (
                <>
                  {message.types === "SYSTEM" ? (
                    <div className="mb-4 mt-2 mx-auto text-center text-xs lg:text-sm text-slate-700 bg-[#216a7010] px-8 py-2.5 rounded-xl">
                      <span className="font-bold">
                        New chat has been created.
                      </span>{" "}
                      <br />
                      Interview the talent to see if they are a good fit for
                      your job!
                    </div>
                  ) : (
                    <div
                      key={message.id}
                      className={`flex gap-2  ${
                        message.receiverId == id
                          ? "ml-[20%] justify-end"
                          : " justify-start mr-[20%]"
                      } `}
                    >
                      <div className={` flex gap-2  ${
                            message.receiverId == id ? "" : "flex-row-reverse"
                          }`}>
                        <div className="">
                          {/* Modal for translate and delete */}
                          {showModal === message.id && (
                            <div
                              ref={modalRef}
                              className="right-0 flex w-16 rounded-lg text-xl z-10"
                            >
                              <button
                                className="px-0 py-2  rounded-lg  w-full text-[#17784b]"
                                onClick={() => {
                                  translateText(message, true);
                                  setShowModal(null);
                                }}
                              >
                                <MdOutlineTranslate />
                              </button>
                              {message.receiverId == id && (
                                  <button
                                    className="px-0 py-2 w-full rounded-lg text-[#17784b]"
                                    onClick={() => handleDelete(message.id,true)}
                                  >
                                    <MdDeleteForever />
                                  </button>
                              )}
                            </div>
                          )}
                        </div>

                        <div
                          className={`${
                            message.message === "This message is deleted" ||
                            message.types === "DELETED"
                              ? "bg-opacity-80"
                              : ""
                          } cursor-pointer px-4 py-2 rounded-lg flex items-end gap-2 shadow-sm bg-[#17784b] text-white`}
                          onClick={() => {
                            if (
                              message.message !== "This message is deleted" &&
                              message.types !== "DELETED"
                            ) {
                              handleShowModal(message.id);
                            }
                          }}
                        >
                          {message.message === "This message is deleted" ||
                          message.types === "DELETED" ? (
                            <h1 className="text-xs italic sm:text-sm md:text-md">
                              This message is deleted
                            </h1>
                          ) : (
                            <h1 className="text-xs sm:text-sm md:text-md">
                              {RenderTextWithUrls(message.message)}
                            </h1>
                          )}
                          <h6 className="text-[8px] md:text-[9px]">
                            {new Date(message.timestamp).toLocaleTimeString(
                              [],
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )}
                          </h6>
                        </div>
                      </div>
                    </div>
                  )}
                  {showDate && (
                    <div className="text-center text-xs text-gray-600 mb-2">
                      {new Date(message.timestamp).toDateString()}
                    </div>
                  )}
                </>
              );
            })}

          {loading && (
            <div className="w-full h-full flex justify-center items-center my-8">
              <div className="z-50 flex items-center justify-center h-full w-full">
                <div className="w-16 lg:w-24 h-16 lg:h-24 border-[6px] border-t-[#17784b] border-gray-200 rounded-full animate-spin"></div>
              </div>
            </div>
          )}

          {/* profile picture and name */}
          <div className="w-full flex flex-col items-center justify-center mt-4">
            <div className="w-[12vmin] h-[12vmin] lg:w-[8vmin] lg:h-[8vmin] items-center flex justify-center">
              {profileImageDisplay(image, groupName, 12)}
            </div>
            <h1 className="text-sm md:text-md lg:text-lg mt-2 font-semibold text-center">
              {groupName}
            </h1>
          </div>
        </>
      </div>
      <div className="flex gap-2 py-2 px-1">
        <input
          type="text"
          className="w-full h-10 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17784b] text-sm md:text-md placeholder:text-[#17784b] placeholder-opacity-50 text-[#17784b]"
          placeholder={"Type your message"}
          value={newMessage}
          onChange={(e) => {
            setNewMessage(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          // onFocus={() => handleTyping(true)}
          // onBlur={() => handleTyping(false)}
        />
        <button
          onClick={() => {
            handleMessageSubmit();
          }}
          className="px-3 bg-[#17784b] text-white rounded-lg"
        >
          <IoSend size={20} />
        </button>
      </div>
    </div>
  );
};

ChatContainer.propTypes = {
  groupName: PropTypes.string,
  image: PropTypes.string,
  id: PropTypes.string,
  userId: PropTypes.string,
  sendPrivate: PropTypes.func,
  lastSocketMessage: PropTypes.object,
  setMoblileScreen: PropTypes.func,
};
