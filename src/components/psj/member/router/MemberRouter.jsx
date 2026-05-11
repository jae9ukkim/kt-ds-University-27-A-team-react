import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { MainPage } from "../pages/MainPage";
import { InquiryWritePage } from "../pages/InquiryWritePage";
import { InquiryListPage } from "../pages/InquiryListPage";
import { InquiryDetailPage } from "../pages/InquiryDetailPage";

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
