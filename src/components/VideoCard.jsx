import { formatViews, timeAgo } from "../utils/globalUtils";

const VideoCard = ({ video }) => {
  const { snippet, statistics } = video;
  return (
    <div className="mr-2 mt-4">
      <img
        className="w-full rounded-xl"
        alt={snippet.title}
        src={snippet.thumbnails.medium.url}
      />
      <p className="mt-2 text-md font-semibold">
        {snippet.title || snippet.localized.title}
      </p>
      <p className="mt-2 text-sm text-gray-600">{snippet.channelTitle}</p>
      {statistics && (
        <p className="text-sm text-gray-600">
          {formatViews(statistics.viewCount)} . {timeAgo(snippet.publishedAt)}
        </p>
      )}
    </div>
  );
};

export default VideoCard;
