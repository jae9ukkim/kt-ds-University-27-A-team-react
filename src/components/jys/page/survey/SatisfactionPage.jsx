import SurveyListTemplate from "./SurveyListTemplate";
import surveyListData from "../../data/surveyListData";
import surveyColumns from "../../data/surveyColumns";

// 만족도 조회
const SatisfactionPage = () => {
  return (
    <SurveyListTemplate
      title="만족도 조사"
      description="만족도 조사 목록입니다."
      columns={surveyColumns}
      data={surveyListData}
    />
  );
};

export default SatisfactionPage;
