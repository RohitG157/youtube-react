import { useSelector } from "react-redux";
import MenuItems from "./MenuItems";

const SideBar = () => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);

  if (!isMenuOpen) return null;
  return (
    <div className="col-span-2 mx-4 px-4">
      <div className="mb-2">
        <MenuItems />
      </div>

      <div className="mb-2">
        <MenuItems />
      </div>

      <div className="mb-2">
        <MenuItems />
      </div>
    </div>
  );
};

export default SideBar;
