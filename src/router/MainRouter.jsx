import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AddManager from "../components/yjt/AddManager.jsx";
import MyPage from "../components/ihg/page/mypage/MyPage.jsx";
import MemberInformation from "../components/ihg/page/MemberInformation";
import FindId from "../components/ihg/page/FindId";
import FindPassword from "../components/ihg/page/FindPassword";
import ProtectedRoute from "./ProtectedRoute";
import Signup from "../components/ihg/page/Signup";
import Login from "../components/ihg/page/Login";
import Main from "../components/ihg/page/Main";
import NotFoundPage from "../components/common/error/NotFoundPage";
import MainLayout from "../layout/MainLayout";
import AccountList from "../components/yjt/AccountList";
import Detail from "../components/yjt/Detail";
import LoginHistory from "../components/yjt/LoginHistory";
import AdminLoginPage from "../components/swc/AdminLoginPage.jsx";
import OTUChangePassword from "../components/swc/OTUChangePassword.jsx";
import SurveyRegistLayout from "../layout/adminSurveyLayout/regist/SurveyRegistLayout.jsx";
import CheckPassword from "../components/ihg/page/CheckPassword";
import SurveyDetailPage from "../components/jys/page/surveyDetailPage/SurveyDetailPage";
import SurveyResponse from "../components/kjg/SurveyResponse";
import SurveyReportPreview from "../components/kjg/SurveyReportPreview";
import SurveyList from "../components/kjg/SurveyList";
import ChangePassword from "../components/ihg/page/ChangePassword";
import SurveyMainLayout from "../layout/memberSurveyLayout/surveyMainLayout/SurveyMainLayout.jsx";
import SurveyPage from "../components/jys/page/survey/SurveyPage.jsx";
import SurveyParticipantsListLayout from "../layout/adminSurveyLayout/participantsMember/SurveyParticipantsListLayout.jsx";
import SurveyView from "../components/kjg/SurveyView.jsx";
import EnvironmentVariableLayout from "../layout/environmentVariable/environmentVariableLayout.jsx";
import ManagerMyPage from "../components/yjt/ManagerMyPage.jsx";
import ManagerDashboard from "../components/psj/manager/page/ManagerDashboard.jsx";
import ManagerLayout from "../layout/InquiryLayout/ManagerLayout.jsx";
import ManagerInquiryList from "../components/psj/manager/inquiry/ManagerInquiryList.jsx";
import ManagerInquiryDetailPage from "../components/psj/manager/page/ManagerInquiryDetailPage.jsx";
import ManagerFAQList from "../components/psj/manager/faq/ManagerFAQList.jsx";
import ManagerFAQForm from "../components/psj/manager/faq/ManagerAQForm.jsx";
import ManagerFAQmodifyForm from "../components/psj/manager/faq/ManagerFAQmodifyForm.jsx";
import UserLayout from "../layout/InquiryLayout/UserLayout.jsx";
import UserInquiryMainPage from "../components/psj/member/pages/UserInquiryMainPage.jsx";
import UserInquiryWritePage from "../components/psj/member/pages/UserInquiryWritePage.jsx";
import UserInquiryListPage from "../components/psj/member/pages/UserInquiryListPage.jsx";
import UserInquiryContentPage from "../components/psj/member/pages/UserInquiryContentPage.jsx";
import UserAllInquiryListPage from "../components/psj/member/pages/UserAllInquiryListPage.jsx";
import UserInquiryFixPage from "../components/psj/member/pages/UserInquiryFixPage.jsx";
import SurveyUpdateLayout from "../layout/adminSurveyLayout/update/SurveyUpdateLayout.jsx";
import AccountMemberList from "../components/yjt/AccountMemberList.jsx";
import MemberDetail from "../components/yjt/MemberDetail.jsx";
import IsSuperManager from "../components/yjt/IsSuperManager.jsx";
import SurveyViewPage from "../components/ihg/page/mypage/SurveyViewPage.jsx";
import MemberMypage from "../layout/memberMypageLayout/MemberMypage.jsx";

const MainRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <NotFoundPage />,
      children: [
        { index: true, element: <Main /> }, // 메인 페이지
        { path: "login", element: <Login /> }, // 로그인 페이지
        { path: "signup", element: <Signup /> }, // 회원가입 페이지
        {
          element: <ProtectedRoute />, // 인증이 필요한 페이지들을 감싸는 보호막
          children: [
            {
              path: "mypage",
              children: [
                {
                  element: <MemberMypage />, // 사이드바 있는 영역
                  children: [
                    { index: true, element: <MyPage /> }, // 마이페이지 메인
                    { path: "check-password", element: <CheckPassword /> }, // 비밀번호 확인 페이지
                    {
                      path: "member-information",
                      element: <MemberInformation />,
                    }, // 회원 정보 페이지
                  ],
                },
                {
                  path: "view/:surveyId",
                  element: <SurveyViewPage />, // 마이페이지에서 설문 상세 보기
                },
              ],
            }, // 마이페이지
            { path: "change-password", element: <ChangePassword /> }, // 비밀번호 변경 페이지
            { path: "change-password/:token", element: <OTUChangePassword /> }, // 비밀번호 변경 페이지

            {
              path: "survey",
              children: [
                {
                  element: <SurveyMainLayout />, // 사이드바 있는 영역
                  children: [
                    { index: true, element: <SurveyPage /> }, // 설문 조회
                    { path: "type/:type", element: <SurveyPage /> }, // 만족도 조사, 사전/사후 설문 (type: satisfaction, pre-post
                  ],
                },

                {
                  path: ":surveyId",
                  element: <SurveyDetailPage />, // 설문 상세
                },
              ],
            },
          ],
        },
        { path: "find-id", element: <FindId /> }, // 아이디 찾기 페이지
        { path: "find-password", element: <FindPassword /> }, // 비밀번호 찾기 페이지
        {
          path: "addSuperManager",
          element: <IsSuperManager />,
        },
        {
          path: "addManager",
          element: <AddManager name="addManager" />,
        },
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
        {
          path: "superManagerMyPage",
          element: <ManagerMyPage name="superManagerMyPage" />,
        },
        {
          path: "managerMyPage",
          element: <ManagerMyPage name="managerMyPage" />,
        },
        // 관리자 페이지
        {
          path: "manager",
          element: <ManagerLayout />,
          children: [
            {
              path: "inquiry/listpage",
              element: <ManagerInquiryList />,
            },
            {
              path: "inquiry/:questionBoardId",
              element: <ManagerInquiryDetailPage />,
            },
            {
              path: "faq/list",
              element: <ManagerFAQList />,
            },
            {
              path: "faq/write",
              element: <ManagerFAQForm />,
            },
            {
              path: "faq/Modify/:id",
              element: <ManagerFAQmodifyForm />,
            },
            {
              path: "dashboard",
              element: <ManagerDashboard />,
            },
          ],
        },

        // 사용자 페이지
        {
          path: "user",
          element: <UserLayout />,
          children: [
            {
              path: "inquiry/mainpage",
              element: <UserInquiryMainPage />,
            },
            {
              path: "inquiry/write",
              element: <UserInquiryWritePage />,
            },
            {
              path: "inquiry/list",
              element: <UserInquiryListPage />,
            },
            {
              path: "inquiry/:questionBoardId",
              element: <UserInquiryContentPage />,
            },
            {
              path: "allinquiry/List",
              element: <UserAllInquiryListPage />,
            },
            {
              path: "/user/inquiry/fix/:questionBoardId",
              element: <UserInquiryFixPage />,
            },
          ],
        },
        {
          path: "admin/login",
          element: <AdminLoginPage />, // 관리자 로그인 페이지
        },
        {
          path: "/admin/survey/demand/list",
          element: <SurveyList surveyType={"demand"} />,
        }, // 수요조사 목록
        {
          path: "/admin/survey/satisfaction/list",
          element: <SurveyList surveyType={"satisfaction"} />,
        }, // 만족도조사 목록
        {
          path: "/admin/survey/pre-post/list",
          element: <SurveyList surveyType={"pre-post"} />,
        }, // 사전/사후조사 목록
        // 수요설문 내용 조회
        {
          path: "/admin/survey/:surveyType/surveyView/:surveyId",
          element: <SurveyView />,
        },
        // 만족도설문 내용 조회
        {
          path: "/admin/survey/satisfaction/surveyView/:surveyId",
          element: <SurveyView />,
        },
        // 사전사후설문 내용 조회
        {
          path: "/admin/survey/pre-post/surveyView/:surveyId",
          element: <SurveyView />,
        },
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
        {
          path: "manager",
          children: [
            {
              path: "survey",
              children: [
                {
                  path: "regist",
                  element: <SurveyRegistLayout />, // 새 설문 등록 페이지
                },
                {
                  path: "participant",
                  element: <SurveyParticipantsListLayout />, // 설문 참여자 목록 보기
                },
                {
                  path: ":surveyType/update/:surveyId",
                  element: <SurveyUpdateLayout />, // 설문 수정
                },
              ],
            },
            {
              path: "env",
              element: <EnvironmentVariableLayout />, // 환경 변수 목록
            },
          ],
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default MainRouter;
