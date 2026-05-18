import SurveyListTemplate from "./SurveyListTemplate";
import surveyColumns from "../../data/surveyColumns";
import { satisfactionSurveyData } from "../../data/satisfactionSurveyData";

// 만족도 조회
const SatisfactionPage = () => {
  return (
    <SurveyListTemplate
      title="만족도 조사"
      description="만족도 조사 목록입니다."
      columns={surveyColumns}
      data={satisfactionSurveyData}
    />
  );
};

export default SatisfactionPage;
