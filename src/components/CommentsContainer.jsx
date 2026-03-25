import comments from "../mocks/comments.json";
import { COMMENT_USR_IMG, THUMBS_UP_IMG } from "../utils/constant";

const Comment = ({ comment }) => {
  return (
    <div className="flex items-center mt-2 bg-gray-50 pr-2 pb-4 shadow-sm">
      <img className="w-15 h-15" alt="comment-user" src={COMMENT_USR_IMG} />
      <div>
        <h1 className="text-lg font-bold pt-2">{comment.author}</h1>
        <p className="text-sm text-gray-600">{comment.comment}</p>
        <div className="flex items-center mt-2">
          <img
            className="w-6 h-6 mr-1"
            alt={comment.likes}
            src={THUMBS_UP_IMG}
          />
          <p className="text-sm text-gray-600 pt-1">{comment.likes}</p>
        </div>
      </div>
    </div>
  );
};
const CommentsList = ({ comments }) => {
  return (
    <div className="bg-gray-100 px-3 pt-1 rounded-xl">
      {comments.map((comment) => (
        <div key={"section-" + comment.id}>
          <Comment key={comment.id} comment={comment} />
          <div className="ml-5 border-l border-l-black">
            <CommentsList
              key={"list-" + comment.id}
              comments={comment.replies}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

const CommentsContainer = () => {
  return (
    <div className="">
      <h1 className="text-xl font-bold mb-4 ml-1">Comments</h1>
      <CommentsList comments={comments} />
    </div>
  );
};

export default CommentsContainer;
