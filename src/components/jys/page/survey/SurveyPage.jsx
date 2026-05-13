import SurveyListTemplate from "./SurveyListTemplate";
import surveyListData from "../../data/surveyListData";
import surveyColumns from "../../data/surveyColumns";

// 설문 조회
const SurveyPage = () => {
  return (
    <SurveyListTemplate
      title="진행 중인 설문"
      description="현재 참여 가능한 설문 목록입니다."
      columns={surveyColumns}
      data={surveyListData}
    />
  );
};

export default SurveyPage;
