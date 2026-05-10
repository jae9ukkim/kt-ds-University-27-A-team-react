import { useParams } from "react-router-dom";
import surveyDetailData from "../../data/surveyDetailData";
import SurveyLayout from "../../survey/SurveyLayout/SurveyLayout";
import SurveyQuestion from "../../survey/SurveyQuestion/SurveyQuestion";
import SurveyOptionGroup from "../../survey/SurveyOptionGroup/SurveyOptionGroup";
import SurveyTextarea from "../../survey/SurveyTextarea/SurveyTextarea";
import SurveyButtonGroup from "../../survey/SurveyButtonGroup/SurveyButtonGroup";

// 설문 상세 페이지
const SurveyDetailPage = () => {
  // URL 파라미터 가져오기
  const { surveyId } = useParams();

  // 현재 설문 찾기
  const survey = surveyDetailData.find((item) => item.id === Number(surveyId));

  // 설문이 없는 경우
  if (!survey) {
    return <div>설문이 존재하지 않습니다.</div>;
  }

  return (
    <SurveyLayout title={survey.title}>
      {/* 질문 목록 출력 */}
      {survey.questions.map((question, index) => (
        <SurveyQuestion
          key={question.id}
          number={index + 1}
          question={question.question}
          required={question.required}
        >
          {/* 객관식 */}
          {question.type === "RADIO" && (
            <SurveyOptionGroup
              type="radio"
              name={question.id}
              options={question.options}
            />
          )}

          {/* 주관식 */}
          {question.type === "TEXT" && (
            <SurveyTextarea placeholder="내용을 입력해주세요." />
          )}
        </SurveyQuestion>
      ))}

      <SurveyButtonGroup />
    </SurveyLayout>
  );
};

export default SurveyDetailPage;
