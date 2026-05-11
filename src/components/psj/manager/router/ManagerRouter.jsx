import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { InquiryList } from "../inquiry/ManagerInquiryList";
import { InquiryDetailPage } from "../page/ManagerInquiryDetailPage";
import { FAQList } from "../faq/ManagerFAQList";
import { FAQForm } from "../faq/ManagerAQForm";
import { FAQmodifyForm } from "../faq/ManagerFAQmodifyForm";
const ManagerRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Navigate to="/manager/inquiry" />,
    },
    {
      path: "/manager/inquiry",
      element: <InquiryList />,
    },
    {
      path: "/manager/inquiry/:id",
      element: <InquiryDetailPage />,
    },
    {
      path: "/manager/faq/list",
      element: <FAQList />,
    },
    {
      path: "/manager/faq/write",
      element: <FAQForm />,
    },
    {
      path: "/manager/faq/Modify/:id",
      element: <FAQmodifyForm />,
    },
  ]);

  return <RouterProvider router={router} />;
};

export default ManagerRouter;
