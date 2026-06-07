import { useSelector } from "react-redux";
import AllSurveyPage from "./survey/survey/AllSurveyPage";
import Login from "./login/Login";

function Main() {
  const userRole = useSelector((state) => state?.user?.userInfo?.role);
  console.log(userRole);
  if (userRole === "ROLE_MANAGER") {
    return (
      <div className="main-page">
        <h1>메인 페이지 입니다.</h1>
        <div>관리자 권한이 확인되었습니다.</div>
        <div>뭘 보여줘야 될까요?</div>
      </div>
    );
  }
  if (userRole === "ROLE_MEMBER") {
    return <AllSurveyPage />;
  }
  if (userRole === "ROLE_SUPER") {
    return (
      <div className="main-page">
        <h1>메인 페이지 입니다.</h1>
        <div>슈퍼관리자 권한이 확인되었습니다.</div>
        <div>뭘 보여줘야 될까요?</div>
      </div>
    );
  }
  return <Login />;
}

export default Main;
