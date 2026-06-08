import { useSelector } from "react-redux";
import AllSurveyPage from "./survey/survey/AllSurveyPage";
import Login from "./login/Login";
import ManagerMainPage from "../manager/mainpage/ManagerMainPage";
import SuperManagerMyPage from "../manager/mainpage/SuperManagerMainPage";

function Main() {
  const userRole = useSelector((state) => state?.user?.userInfo?.role);
  console.log(userRole);
  if (userRole === "ROLE_MANAGER") {
    return (
      <ManagerMainPage />
    );
  }
  if (userRole === "ROLE_MEMBER") {
    return <AllSurveyPage />;
  }
  if (userRole === "ROLE_SUPER") {
    return (
      <SuperManagerMyPage />
    );
  }
  return <Login />;
}

export default Main;
