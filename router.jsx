import { createBrowserRouter } from "react-router-dom";
import Home from "./src/Home";
import Error from "./src/Error";
import LogIn from "./src/LogIn";
import AlreadyLoggedIn from "./src/AlreadyLoggin";
import PostPage from "./src/PostPage";
import ExpandedPost from "./src/ExpandedPost";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <Error />,
    children: [
      {
        path: "/log-in",
        element: <LogIn />,
      },
      {
        path: "/already-logged-in",
        element: <AlreadyLoggedIn />,
      },
      {
        path: "/posts",
        element: <PostPage />,
      },
      {
        path: "/posts/:postId",
        element: <ExpandedPost />,
      },
      //   {
      //     index: true,
      //     element: <HomePageContent />,
      //   },
    ],
  },
]);

export default router;
