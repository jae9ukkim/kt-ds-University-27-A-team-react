import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ManagerMainLayout from "../ManagerMainLayout";
import AddSuperManager from "../AddSuperManager";
import AccountList from "../AccountList";
import Detail from "../Detail";
import LoginHistory from "../LoginHistory";

const AdminRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <ManagerMainLayout />,
      children: [
        {
          path: "addAdmin",
          element: <AddSuperManager name="addAdmin" />,
        },
        {
          path: "addUser",
          element: <AddSuperManager name="addUser" />,
        },
        {
          path: "adminList",
          element: <AccountList name="adminList" />,
        },
        {
          path: "userList",
          element: <AccountList name="userList" />,
        },
        {
          path: "adminDetail",
          element: <Detail name="adminDetail" />,
        },
        {
          path: "userDetail",
          element: <Detail name="userDetail" />,
        },
        {
          path: "loginHistory",
          element: <LoginHistory name="loginHistory" />,
        },
        // {
        //   path: "article",
        //   element: <ArticleLayout />,
        //   children: [
        //     { index: true, element: <ArticleMain /> },
        //     { path: ":id", element: <ArticleDetail /> },
        //   ],
        // },
      ],
    },
  ]);
  //Route설정

  return <RouterProvider router={router} />;
  //
};
export default AdminRouter;
