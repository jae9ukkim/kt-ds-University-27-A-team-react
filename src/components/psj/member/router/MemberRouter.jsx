import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { MainPage } from "../pages/UserMainPage";
import { InquiryWritePage } from "../pages/UserInquiryWritePage";
import { InquiryListPage } from "../pages/UserInquiryListPage";
import { InquiryDetailPage } from "../pages/UserInquiryContentPage";

const MemberRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Navigate to="/main" />,
    },
    {
      path: "/main",
      element: <MainPage />,
    },
    {
      path: "/inquiry/write",
      element: <InquiryWritePage />,
    },
    {
      path: "/inquiry/list",
      element: <InquiryListPage />,
    },
    {
      path: "/inquiry/:id",
      element: <InquiryDetailPage />,
    },
  ]);

  return <RouterProvider router={router} />;
};

export default MemberRouter;
