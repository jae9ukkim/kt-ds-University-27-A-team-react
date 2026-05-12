import FirstPage from "../ksw/manager/demandSurvey/regist/FirstPage.jsx";
import SecondPage from "../ksw/manager/demandSurvey/regist/SecondPage.jsx";
import { useSelector } from "react-redux";

/**
 * 설문 등록 메인 컴포넌트
 * FirstPage(기본 정보 입력)와
 * SecondPage(설문 항목 입력)를 전환하는 역할을 담당한다.
 */

const DemondSurveyRegist = () => {
  // Redux store에서 현재 화면 모드를 가져온다.
  // viewMode 값은 "firstPage" 또는 "secondPage"로 설정된다.
  const viewMode = useSelector((state) => state.survey.viewMode);

  return (
    <>
      {viewMode === "firstPage" && <FirstPage />}
      {viewMode === "secondPage" && <SecondPage />}
    </>
  );
};

export default DemondSurveyRegist;
