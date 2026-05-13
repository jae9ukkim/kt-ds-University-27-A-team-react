import surveyColumns from "../../data/surveyColumns";
import surveyListData from "../../data/surveyListData";
import SurveyListTemplate from "./SurveyListTemplate";

// 사전 / 사후 설문 페이지
const PrePostPage = () => {
  return (
    <SurveyListTemplate
      title="사전 / 사후 설문"
      description="사전 / 사후 설문 목록입니다."
      columns={surveyColumns}
      data={surveyListData}
    />
  );
};

export default PrePostPage;
