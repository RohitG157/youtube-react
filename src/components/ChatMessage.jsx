import { COMMENT_USR_IMG } from "../utils/constant";

const ChatMessage = ({ author, message }) => {
  return (
    <div className="flex items-center py-1">
      <img className="w-10" src={COMMENT_USR_IMG} alt="live chat usr" />
      <p className="mx-2 font-bold text-md text-gray-600">{author}</p>
      <p className="text-sm">{message}</p>
    </div>
  );
};

export default ChatMessage;
