import { prePostSurveyData } from "../../data/prePostSurveyData";
import surveyColumns from "../../data/surveyColumns";
import SurveyListTemplate from "./SurveyListTemplate";

// 사전 / 사후 설문 페이지
const PrePostPage = () => {
  return (
    <SurveyListTemplate
      title="사전 / 사후 설문"
      description="사전 / 사후 설문 목록입니다."
      columns={surveyColumns}
      data={prePostSurveyData}
    />
  );
};

export default PrePostPage;
