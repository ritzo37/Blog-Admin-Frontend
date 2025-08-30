import { createBrowserRouter } from "react-router-dom";
import Home from "./src/Home";
import Error from "./src/Error";
import LogIn from "./src/LogIn";
import AlreadyLoggedIn from "./src/AlreadyLoggin";
import PostPage from "./src/PostPage";
import EditPost from "./src/EditPost";
import ExpandedPost from "./src/ExpandedPost";
import AddPost from "./src/AddPost";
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
      {
        path: "/posts/edit/:postId",
        element: <EditPost />,
      },
      {
        path: "/posts/add",
        element: <AddPost />,
      },
      //   {
      //     index: true,
      //     element: <HomePageContent />,
      //   },
    ],
  },
]);

export default router;
