import SurveyListTemplate from "../survey/SurveyListTemplate";
import surveyColumns from "../data/surveyColumns";
import { useSurveyList } from "../hooks/useSurveyList";

/**
 * 회원 설문 목록 페이지
 * 설문 타입에 따라 다른 목록을 표시 (수요조사, 만족도, 사전/사후)
 */
const SurveyListPage = () => {
  const { config, data, isLoading, error } = useSurveyList();

  if (isLoading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>로딩 중...</div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "20px", textAlign: "center", color: "red" }}>
        {error}
      </div>
    );
  }

  return (
    <SurveyListTemplate
      title={config?.title || "설문 목록"}
      description={config?.description || ""}
      columns={surveyColumns}
      data={data}
    />
  );
};

export default SurveyListPage;
