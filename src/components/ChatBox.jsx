import { useDispatch } from "react-redux";
import { addMessage } from "../utils/slices/chatSlice";
import { useState } from "react";

const ChatBox = () => {
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
  const handleAddMessage = (e) => {
    if (e.code !== "Enter") return;
    if (!e.target.value) return;
    dispatch(
      addMessage({
        id: Date.now(),
        name: "Rohit",
        message: e.target.value,
      }),
    );
    setMessage("");
  };
  return (
    <div className="mt-2 mr-1 w-full">
      <input
        className="w-full p-2 border border-gray-600"
        type="text"
        placeholder="Type a message..."
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleAddMessage}
        value={message}
      />
    </div>
  );
};

export default ChatBox;
