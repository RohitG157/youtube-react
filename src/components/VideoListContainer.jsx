import { useEffect, useState } from "react";
import VideoCard from "./VideoCard";
import { API_ENDPOINTS } from "../utils/constant";
import { Link } from "react-router";

const VideoListContainer = () => {
  const [videos, setVideos] = useState([]);
  const fetchPopularVideos = async () => {
    const data = await fetch(API_ENDPOINTS.POPULAR_VIDEOS);
    const json = await data.json();
    setVideos(json.items);
  };
  useEffect(() => {
    fetchPopularVideos();
  }, []);
  return (
    <div className="grid grid-cols-5 gap-4 mt-8 cursor-pointer">
      {videos && videos.map((video) => (
        <Link key={video.id} to={"/watch?v=" + video.id}>
          <VideoCard key={video.id} video={video} />
        </Link>
      ))}
    </div>
  );
};

export default VideoListContainer;
