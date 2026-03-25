import { useEffect } from "react";
import ChatMessage from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../utils/slices/chatSlice";
import { getRandomMessage, getRandomName } from "../utils/helper";
import ChatBox from "./ChatBox";

const LiveChat = () => {
  const dispatch = useDispatch();
  const chatMessages = useSelector((store) => store.chat.messages);
  useEffect(() => {
    const i = setInterval(() => {
      const message = {
        id: Date.now(),
        name: getRandomName(),
        message: getRandomMessage(),
      };
      dispatch(addMessage(message));
    }, 1500);
    return () => clearInterval(i);
  }, []);
  return (
    <div>
      {chatMessages.map((m) => (
        <ChatMessage key={m?.id} author={m?.name} message={m?.message} />
      ))}
      <ChatBox />
    </div>
  );
};

export default LiveChat;
