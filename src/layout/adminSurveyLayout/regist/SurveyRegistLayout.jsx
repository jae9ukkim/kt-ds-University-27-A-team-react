import { useDispatch, useSelector } from "react-redux";
import FirstPage from "../../../pages/manager/survey/regist/FirstPage.jsx";
import SecondPage from "../../../pages/manager/survey/regist/SecondPage.jsx";
import { useEffect } from "react";
import { fetchSurveyDetail } from "../../../components/kjg/fetch/surveyFetch.js";
import {
  resetSurveyState,
  setSurveyFields,
  setSurveyInfo,
  setViewMode,
} from "../../../store/slices/surveySlice.js";

/**
 * 설문 등록 메인 컴포넌트
 * FirstPage(기본 정보 입력)와
 * SecondPage(설문 항목 입력)를 전환하는 역할을 담당한다.
 */

const SurveyRegistLayout = () => {
  // Redux store에서 현재 화면 모드를 가져온다.
  // viewMode 값은 "firstPage" 또는 "secondPage"로 설정된다.
  const viewMode = useSelector((state) => state.survey.viewMode);
  const dispatch = useDispatch();
  const surveyInfo = useSelector((state) => state.survey.surveyInfo);

  useEffect(() => {
    if (surveyInfo.srvyId) {
      const copySurvey = async () => {
        dispatch(setViewMode("firstPage"));
        const copyResult = await fetchSurveyDetail("demand", surveyInfo.srvyId);
        const { fields, ...info } = copyResult.result;

        dispatch(setSurveyInfo(info));
        dispatch(setSurveyFields(fields));
      };

      copySurvey();
    } else {
      dispatch(resetSurveyState());
    }
  }, [surveyInfo.srvyId, dispatch]);

  return (
    <>
      {viewMode === "firstPage" && <FirstPage />}
      {viewMode === "secondPage" && <SecondPage />}
    </>
  );
};

export default SurveyRegistLayout;
