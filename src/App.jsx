import { Provider } from "react-redux";
import {
  BrowserRouter,
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Body from "./components/Body";
import Header from "./components/Header";
import store from "./utils/store";
import MainContainer from "./components/MainContainer";
import Watch from "./components/Watch";
import SearchResults from "./components/SearchResults";
import Demo from "./components/Demo";

const Layout = () => (
  <>
    <Header />
    <Body />
  </>
);

function App() {
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <MainContainer />,
        },
        {
          path: "/watch",
          element: <Watch />,
        },
        {
          path: "/search/:searchTerm",
          element: <SearchResults />,
        },
        {
          path: "/demo",
          element: <Demo />,
        },
      ],
    },
  ]);
  return (
    <Provider store={store}>
      <RouterProvider router={appRouter} />
    </Provider>
  );
}

export default App;
