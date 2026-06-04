import ProtectedRoute from "../ProtectedRoute.jsx";
import MemberMypage from "../../layout/memberMypageLayout/MemberMypage.jsx";
import MyPage from "../../pages/member/mypage/MyPage.jsx";
import CheckPassword from "../../pages/member/mypage/CheckPassword.jsx";
import MemberInformation from "../../pages/member/mypage/MemberInformation.jsx";
import SurveyDetailPage from "../../pages/member/survey/detail/SurveyDetailPage.jsx";
import ChangePassword from "../../pages/member/mypage/ChangePassword.jsx";
import SurveyMainLayout from "../../layout/memberSurveyLayout/surveyMainLayout/SurveyMainLayout.jsx";
import SurveyListPage from "../../pages/member/survey/list/SurveyListPage.jsx";
import FindId from "../../pages/member/find/FindId.jsx";
import FindPassword from "../../pages/member/find/FindPassword.jsx";
import UserLayout from "../../layout/InquiryLayout/UserLayout.jsx";
import UserInquiryMainPage from "../../pages/member/inquiry/UserInquiryMainPage.jsx";
import UserInquiryWritePage from "../../pages/member/inquiry/UserInquiryWritePage.jsx";
import UserInquiryListPage from "../../pages/member/inquiry/UserInquiryListPage.jsx";
import UserInquiryContentPage from "../../pages/member/inquiry/UserInquiryContentPage.jsx";
import UserAllInquiryListPage from "../../pages/member/inquiry/UserAllInquiryListPage.jsx";
import UserInquiryFixPage from "../../pages/member/inquiry/UserInquiryFixPage.jsx";

export const memberRoutes = [
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "mypage",
        element: <MemberMypage />,
        children: [
          { index: true, element: <MyPage /> },
          { path: "check-password", element: <CheckPassword /> },
          { path: "member-information", element: <MemberInformation /> },
        ],
      },
      { path: "mypage/view/:surveyId", element: <SurveyDetailPage /> },
      { path: "change-password", element: <ChangePassword /> },
      {
        path: "survey",
        element: <SurveyMainLayout />,
        children: [
          { index: true, element: <SurveyListPage /> },
          { path: "type/:type", element: <SurveyListPage /> },
        ],
      },
      { path: "survey/:surveyId", element: <SurveyDetailPage /> },
    ],
  },
  { path: "find-id", element: <FindId /> },
  { path: "find-password", element: <FindPassword /> },
  {
    path: "user",
    element: <UserLayout />,
    children: [
      { path: "inquiry/mainpage", element: <UserInquiryMainPage /> },
      { path: "inquiry/write", element: <UserInquiryWritePage /> },
      { path: "inquiry/list", element: <UserInquiryListPage /> },
      {
        path: "inquiry/:questionBoardId",
        element: <UserInquiryContentPage />,
      },
      { path: "allinquiry/list", element: <UserAllInquiryListPage /> },
      {
        path: "inquiry/fix/:questionBoardId",
        element: <UserInquiryFixPage />,
      },
    ],
  },
];
