import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { closeSideBar } from "../utils/slices/appSlice";
import { useSearchParams } from "react-router";
import CommentsContainer from "./CommentsContainer";
import LiveChat from "./LiveChat";

const Watch = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  useEffect(() => {
    dispatch(closeSideBar());
  }, []);
  return (
    <>
      <div className="col-span-10 w-full">
        <div className="grid grid-cols-12 m-4 py-2 px-4 w-full">
          <div className="flex w-full aspect-video col-span-9">
            <iframe
              className="w-full h-full rounded-xl"
              src={
                "https://www.youtube.com/embed/" +
                searchParams.get("v") +
                "?autoplay=1"
              }
              title="YouTube video player"
              allowFullScreen
            ></iframe>
          </div>
          <div className="w-full col-span-3 ml-4 p-2 border border-black flex flex-col-reverse h-150 overflow-y-scroll"><LiveChat /></div>
        </div>

        <div className="m-4 py-2 px-4">
          <CommentsContainer />
        </div>
      </div>
    </>
  );
};

export default Watch;
