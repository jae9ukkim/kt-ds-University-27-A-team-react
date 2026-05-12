import { createBrowserRouter, RouterProvider } from "react-router-dom";
import SurveyList from "../SurveyList";
import SurveyReportPreview from "../SurveyReportPreview";
import SurveyResponse from "../SurveyResponse";

const SurveyRouter = () => {
  const router = createBrowserRouter([
    { path: "/admin/survey/demand/list", element: <SurveyList /> }, // 수요조사 목록
    { path: "/admin/survey/satisfaction/list", element: <SurveyList /> }, // 만족도조사 목록
    { path: "/admin/survey/pre-post/list", element: <SurveyList /> }, // 사전/사후조사 목록
    {
      path: "/admin/survey/demand/reportPreview", // 수요조사 결과 미리보기
      element: <SurveyReportPreview />,
    },
    {
      path: "/admin/survey/satisfaction/reportPreview", // 만족도조사 결과 미리보기
      element: <SurveyReportPreview />,
    },
    {
      path: "/admin/survey/pre-post/reportPreview", // 사전/사후조사 결과 미리보기
      element: <SurveyReportPreview />,
    },
    { path: "/admin/survey/demand/response", element: <SurveyResponse /> }, // 수요 설문 답변보기
    {
      path: "/admin/survey/satisfaction/response", // 만족도 설문 답변보기
      element: <SurveyResponse />,
    },
    {
      path: "/admin/survey/pre-post/response", // 사전/사후 설문 답변보기
      element: <SurveyResponse />,
    },
  ]);

  return <RouterProvider router={router} />;
};

export default SurveyRouter;
