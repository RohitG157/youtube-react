import { Link } from "react-router";

const MenuItems = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold pt-2">You</h1>
      <ul>
        <li className="text-md pb-1.5 mt-1">
          <Link to="/">Home</Link>
        </li>
        <li className="text-md pb-1.5 mt-1">Shorts</li>
        <li className="text-md pb-1.5 mt-1">Subscriptions</li>
        <li></li>
      </ul>
    </div>
  );
};

export default MenuItems;
