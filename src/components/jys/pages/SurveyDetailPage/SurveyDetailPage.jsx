import { useNavigate, useParams } from "react-router-dom";
import Textarea from "../../common/textarea/Textarea";
import SurveyOptionGroup from "../../survey/SurveyOptionGroup/SurveyOptionGroup";
import SurveyQuestion from "../../survey/SurveyQuestion/SurveyQuestion";
import SurveyLayout from "../../survey/SurveyLayout/SurveyLayout";
import surveyDetailData from "../../data/surveyDetailData";
import Button from "../../../common/button/Button";

// 설문 상세 페이지
const SurveyDetailPage = () => {
  // URL 파라미터 가져오기
  const { surveyId } = useParams();

  // 페이지 이동
  const navigate = useNavigate();

  // 현재 설문 찾기
  const survey = surveyDetailData.find((item) => item.id === Number(surveyId));

  // 취소 버튼
  const cancelOnClickHandler = () => {
    navigate("/");
  };

  // 제출 버튼
  const postButtonSubmitHandler = () => {
    console.log("제출");

    // 제출 후 메인 이동
    navigate("/survey");
  };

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
            <Textarea placeholder="내용을 입력해주세요." />
          )}
        </SurveyQuestion>
      ))}

      <div style={{ display: "flex", gap: "12px" }}>
        <Button text="제출" onClick={postButtonSubmitHandler} />

        <Button text="취소" variant="cancel" onClick={cancelOnClickHandler} />
      </div>
    </SurveyLayout>
  );
};

export default SurveyDetailPage;
