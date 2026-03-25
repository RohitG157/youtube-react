import { useEffect } from "react";
import ButtonList from "./ButtonList";
import VideoListContainer from "./VideoListContainer";
import { useDispatch } from "react-redux";
import { openSideBar } from "../utils/slices/appSlice";

const MainContainer = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(openSideBar());
  }, []);
  return (
    <div className="col-span-10">
      <ButtonList />
      <VideoListContainer />
    </div>
  );
};

export default MainContainer;
