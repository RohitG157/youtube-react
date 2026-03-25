import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { API_ENDPOINTS } from "../utils/constant";
import { useDispatch } from "react-redux";
import { addSearchTerm } from "../utils/slices/searchSlice";
import VideoCard from "./VideoCard";

const SearchResults = () => {
  const [searchResults, setSearchResults] = useState([]);
  const dispatch = useDispatch();
  const { searchTerm } = useParams();
  // const searchResults = useSelector((store) => store.search.searchResults);
  dispatch(addSearchTerm(searchTerm));

  const fetchSearchResults = async () => {
    console.log(API_ENDPOINTS.SEARCH_LIST(searchTerm));
    const data = await fetch(API_ENDPOINTS.SEARCH_LIST(searchTerm));
    const json = await data.json();
    console.log(json.items);
    setSearchResults(json.items);
  };
  useEffect(() => {
    fetchSearchResults();
  }, [searchTerm]);

  return (
    <div className="col-span-10">
      <div className="grid grid-cols-5 gap-4 mt-8 cursor-pointer">
        {searchResults?.length && searchResults.map((video) => (
          <Link key={video.id?.videoId} to={"/watch?v=" + video.id?.videoId}>
            <VideoCard video={video} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
