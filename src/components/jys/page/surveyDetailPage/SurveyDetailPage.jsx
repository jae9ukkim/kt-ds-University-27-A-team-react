import { useNavigate, useParams } from "react-router-dom";
import surveyDetailData from "../../data/surveyDetailData";
import Button from "../../../common/button/Button";
import InputGroup from "../../../common/inputGroup/InputGroup";
import { useEffect, useRef, useState } from "react";
import SurveyQuestionLayout from "../../../../layout/memberSurveyLayout/surveyQuestionLayout/SurveyQuestionLayout";
import SurveyDetailLayout from "../../../../layout/memberSurveyLayout/surveyDetailLayout/SurveyDetailLayout";
import Modal from "../../../common/Modal/Modal";

// 설문 상세 페이지
const SurveyDetailPage = () => {
  // 답변 상태 저장
  const [answers, setAnswers] = useState({});

  // Modal ref
  const dialogRef = useRef();

  // URL 파라미터 가져오기
  const { surveyId } = useParams();

  // 페이지 이동
  const navigate = useNavigate();

  // 현재 설문 찾기
  const survey = surveyDetailData.find((item) => item.id === Number(surveyId));

  // 취소 버튼
  const cancelOnClickHandler = () => {
    navigate("/survey");
  };

  // 제출 버튼
  const postButtonSubmitHandler = () => {
    console.log("제출", answers);

    // 제출 후 메인 이동
    navigate("/survey");
  };

  // checked 값 변경 함수 (text / radio)
  const handleChange = (questionId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  // checkbox 값 변경 함수
  const handleCheckboxChange = (questionId, value, checked) => {
    setAnswers((prev) => {
      const prevArray = prev[questionId] || [];

      return {
        ...prev,
        [questionId]: checked
          ? [...prevArray, value]
          : prevArray.filter((v) => v !== value),
      };
    });
  };

  // 임시 버튼 클릭 시
  const openTempSaveModal = () => {
    dialogRef.current?.showModal();
  };

  // 임시 저장 확인 (DB에 저장)
  const tempSaveHandler = () => {
    console.log("임시 저장", answers);
    // localStorage 저장
    localStorage.setItem(`survey-${surveyId}`, JSON.stringify(answers));
  };

  // answers 변경될 때 자동 저장
  useEffect(() => {
    localStorage.setItem(`survey-${surveyId}`, JSON.stringify(answers));
  }, [answers, surveyId]);

  // 설문이 없는 경우
  if (!survey) {
    return <div>설문이 존재하지 않습니다.</div>;
  }

  return (
    <>
      <SurveyDetailLayout
        title={survey.title}
        actions={
          <>
            <Button
              text="임시 저장"
              variant="outline"
              onClick={openTempSaveModal}
            />

            <Button
              text="취소"
              variant="cancel"
              onClick={cancelOnClickHandler}
            />
          </>
        }
      >
        {/* 질문 목록 출력 */}
        {survey.questions.map((question, index) => (
          <SurveyQuestionLayout
            key={question.id}
            number={index + 1}
            question={question.question}
            required={question.required}
          >
            {/* 객관식 혹은 주관식 */}
            <InputGroup
              key={question.id}
              type={question.type}
              name={`question-${question.id}`}
              value={
                answers[question.id] || (question.type === "checkbox" ? [] : "")
              }
              onChange={(e) => {
                const { value, checked } = e.target;

                if (question.type === "checkbox") {
                  handleCheckboxChange(question.id, value, checked);
                } else {
                  handleChange(question.id, value);
                }
              }}
              options={question.options || []}
            />
          </SurveyQuestionLayout>
        ))}

        {/* 하단 버튼 */}
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <Button text="이전" variant="cancel" onClick={cancelOnClickHandler} />

          <Button text="다음" onClick={postButtonSubmitHandler} />
        </div>
      </SurveyDetailLayout>

      {/* 임시 저장 Modal */}
      <Modal
        dialogRef={dialogRef}
        title="임시 저장하시겠습니까?"
        onConfirm={tempSaveHandler}
      >
        작성 중인 설문 내용을 저장합니다.
      </Modal>
    </>
  );
};

export default SurveyDetailPage;
