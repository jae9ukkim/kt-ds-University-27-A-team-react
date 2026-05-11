import { createBrowserRouter, RouterProvider } from "react-router-dom";
import SurveyList from "../SurveyList";
import SurveyReportPreview from "../SurveyReportPreview";

const SurveyRouter = () => {
  const router = createBrowserRouter([
    { path: "/admin/survey/list", element: <SurveyList /> },
    { path: "/admin/survey/reportpreview", element: <SurveyReportPreview /> },
  ]);

  return <RouterProvider router={router} />;
};

export default SurveyRouter;
