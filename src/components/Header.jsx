import { useDispatch, useSelector } from "react-redux";
import {
  API_ENDPOINTS,
  HAMBURGER_IMG,
  USER_ICON,
  YOUTUBE_LOGO,
} from "../utils/constant";
import { toggleSideBar } from "../utils/slices/appSlice";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { toggleSearchSuggestion } from "../utils/slices/searchSlice";

const Header = () => {
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const isSearchSuggestionOpen = useSelector(
    (store) => store.search.isSearchSuggestionOpen,
  );

  useEffect(() => {
    const timer = setTimeout(() => fetchSearchResults(), 300);

    return () => {
      clearTimeout(timer);
    };
  }, [searchTerm]);

  const fetchSearchResults = async () => {
    const data = await fetch(API_ENDPOINTS.SEARCH + searchTerm);
    const json = await data.json();
    setSuggestions(json[1]);
    dispatch(toggleSearchSuggestion(true));
  };

  const toggleSuggestion = () => {
    setTimeout(() => {
      dispatch(toggleSearchSuggestion(false));
    }, 300);
  };

  const saveSearchTerm = (selectedText) => {
    setTimeout(() => {
      setSearchTerm(selectedText);
      dispatch(toggleSearchSuggestion(false));
    }, 300);
  };

  return (
    <div className="m-2 px-2 py-4 grid grid-flow-col shadow">
      <div className="flex col-span-1">
        <img
          className="h-12 mr-2 cursor-pointer"
          alt="menu-img"
          src={HAMBURGER_IMG}
          onClick={() => toggleSideBarHandler()}
        />
        <img
          className="h-12 ml-2 cursor-pointer"
          alt="youtube-logo"
          src={YOUTUBE_LOGO}
        />
      </div>
      <div className="col-span-10 text-center">
        <div className="relative inline-block w-1/2">
          <div className="flex">
            <input
              className="w-full py-2 pl-4 rounded-l-full border border-[#e5e7eb]"
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onBlur={() => toggleSuggestion()}
            />

            <button
              className="bg-[#f8f8f8] border border-gray-400 py-2 px-4 rounded-r-full text-black font-semibold"
              type="button"
            >
              🔍
            </button>
          </div>
          {isSearchSuggestionOpen && (
            <div className="absolute left-0 right-0 bg-white shadow-lg rounded-xl mt-1 text-left z-50">
              <ul>
                {suggestions.map((suggestion) => (
                  <Link to={"/search/" + suggestion} key={suggestion}>
                    <li
                      className="px-4 py-2 hover:bg-gray-100"
                      onClick={() => saveSearchTerm(suggestion)}
                    >
                      {suggestion}
                    </li>
                  </Link>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      <div className="col-span-1 mx-auto">
        <img className="h-12 mr-2 " alt="user-logo" src={USER_ICON} />
      </div>
    </div>
  );
};

export default Header;
