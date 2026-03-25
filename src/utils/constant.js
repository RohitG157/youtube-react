export const HAMBURGER_IMG =
  "https://icons.veryicon.com/png/o/miscellaneous/linear-icon-45/hamburger-menu-4.png";
export const YOUTUBE_LOGO =
  "https://www.gstatic.com/youtube/img/promos/3a7314033f628e17000590a982b52ebbba026579e29642d66a9a52aef15ca3f1_244x112.webp";
export const USER_ICON =
  "https://cdn-icons-png.flaticon.com/512/10307/10307911.png";
export const COMMENT_USR_IMG =
  "https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg";
export const THUMBS_UP_IMG =
  "https://i.pinimg.com/736x/96/a2/71/96a27139e8352b383677452d7dd6edd2.jpg";

export const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
export const API_ENDPOINTS = {
  POPULAR_VIDEOS: `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=Ks-_Mh1QhMc%2Cc0KYU2j0TM4%2CeIho2S0ZahI&maxResults=50&regionCode=IN&key=${YOUTUBE_API_KEY}`,
  SEARCH: "/youtube/complete/search?client=firefox&ds=yt&q=",
  SEARCH_LIST: (q) =>
    `https://youtube.googleapis.com/youtube/v3/search?maxResults=50&part=snippet&q=${q}&key=${YOUTUBE_API_KEY}`,
};
export const SIZE_LIVE_MESSAGES = 50;
