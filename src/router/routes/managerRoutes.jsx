import ManagerProtectedRoute from "../ManagerProtectedRoute.jsx";
import ManagerChangePassword from "../../pages/manager/mypage/ManagerChangePassword.jsx";
import AddManager from "../../pages/manager/regist/AddManager.jsx";
import AccountList from "../../pages/manager/listAll/AccountList.jsx";
import AccountMemberList from "../../pages/manager/listAll/AccountMemberList.jsx";
import Detail from "../../pages/manager/detail/Detail.jsx";
import MemberDetail from "../../pages/manager/detail/MemberDetail.jsx";
import LoginHistory from "../../pages/manager/history/LoginHistory.jsx";
import CheckPwd from "../../pages/manager/mypage/CheckPwd.jsx";
import ManagerMyPage from "../../pages/manager/mypage/ManagerMyPage.jsx";
import ManagerLayout from "../../layout/InquiryLayout/ManagerLayout.jsx";
import ManagerInquiryList from "../../pages/manager/inquiry/inquiry/ManagerInquiryList.jsx";
import ManagerInquiryDetailPage from "../../pages/manager/inquiry/page/ManagerInquiryDetailPage.jsx";
import ManagerFAQList from "../../pages/manager/inquiry/faq/ManagerFAQList.jsx";
import ManagerFAQForm from "../../pages/manager/inquiry/faq/ManagerFAQForm.jsx";
import ManagerFAQModifyForm from "../../pages/manager/inquiry/faq/ManagerFAQModifyForm.jsx";
import ManagerDashboard from "../../pages/manager/inquiry/page/ManagerDashboard.jsx";
import SurveyList from "../../pages/manager/survey/surveyList/SurveyList.jsx";
import SurveyView from "../../pages/manager/survey/surveyView/SurveyView.jsx";
import SurveyRegistLayout from "../../layout/adminSurveyLayout/regist/SurveyRegistLayout.jsx";
import SurveyParticipantsListLayout from "../../layout/adminSurveyLayout/participantsMember/SurveyParticipantsListLayout.jsx";
import SurveyUpdateLayout from "../../layout/adminSurveyLayout/update/SurveyUpdateLayout.jsx";
import SurveyResponse from "../../pages/manager/survey/surveyResponse/SurveyResponse.jsx";
import SurveyReportPreview from "../../pages/manager/survey/reportPreview/SurveyReportPreview.jsx";
import EnvironmentVariableLayout from "../../layout/environmentVariable/EnvironmentVariableLayout.jsx";
import ExcelHistory from "../../pages/manager/history/ExcelHistory.jsx";

export const managerRoutes = [
  {
    element: <ManagerProtectedRoute />,
    children: [
      {
        path: "managerChangePassword",
        element: <ManagerChangePassword />,
      },
      { path: "addManager", element: <AddManager name="addManager" /> },
      {
        path: "managerList",
        element: <AccountList name="managerList" />,
      },
      {
        path: "userList",
        element: <AccountMemberList name="userList" />,
      },
      {
        path: "managerDetail/:id",
        element: <Detail name="managerDetail" />,
      },
      {
        path: "memberDetail/:id",
        element: <MemberDetail name="memberDetail" />,
      },
      {
        path: "loginHistory",
        element: <LoginHistory name="loginHistory" />,
      },
      { path: "checkPwd", element: <CheckPwd name="CheckPwd" /> },
      {
        path: "superManagerMyPage",
        element: <ManagerMyPage name="superManagerMyPage" />,
      },
      {
        path: "managerMyPage",
        element: <ManagerMyPage name="managerMyPage" />,
      },
      {
        path: "excelDownload/history",
        element: <ExcelHistory />,
      },
      {
        path: "manager",
        element: <ManagerLayout />,
        children: [
          { path: "inquiry/listpage", element: <ManagerInquiryList /> },
          {
            path: "inquiry/:questionBoardId",
            element: <ManagerInquiryDetailPage />,
          },
          { path: "faq/list", element: <ManagerFAQList /> },
          { path: "faq/write", element: <ManagerFAQForm /> },
          { path: "faq/modify/:id", element: <ManagerFAQModifyForm /> },
          { path: "dashboard", element: <ManagerDashboard /> },
          {
            path: "survey",
            children: [
              { path: ":surveyType/list", element: <SurveyList /> },
              {
                path: ":surveyType/surveyView/:surveyId",
                element: <SurveyView />,
              },
              {
                path: ":surveyType/regist",
                element: <SurveyRegistLayout />,
              },
              {
                path: ":surveyId/participants",
                element: <SurveyParticipantsListLayout />,
              },
              {
                path: ":surveyType/update/:surveyId",
                element: <SurveyUpdateLayout />,
              },
              {
                path: ":surveyType/response/:surveyId",
                element: <SurveyResponse />,
              },
              {
                path: ":surveyType/reportPreview/:surveyId",
                element: <SurveyReportPreview />,
              },
            ],
          },
          { path: "env", element: <EnvironmentVariableLayout /> },
        ],
      },
    ],
  },
];
