import SideBar from "./SideBar";
import MainContainer from "./MainContainer";
import { Outlet } from "react-router";

const Body = () => {
  console.log("Inside Body");
  return (
    <div className="grid grid-cols-12 gap-4 w-full">
      <SideBar />
      <Outlet />
    </div>
  );
};

export default Body;
