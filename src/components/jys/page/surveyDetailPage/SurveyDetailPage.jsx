import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

import Button from "../../../common/button/Button";
import InputGroup from "../../../common/inputGroup/InputGroup";
import Modal from "../../../common/Modal/Modal";

import SurveyQuestionLayout from "../../../../layout/memberSurveyLayout/surveyQuestionLayout/SurveyQuestionLayout";
import SurveyDetailLayout from "../../../../layout/memberSurveyLayout/surveyDetailLayout/SurveyDetailLayout";

import {
  createSurvey,
  fetchSurveyById,
  startSurvey,
} from "../../fetch/fetchSurveys";

// 설문 상세 페이지
const SurveyDetailPage = () => {
  /*
   * answers 상태 구조
   *
   * {
   *   "SQ-0001": { answerText: "좋았습니다." },
   *   "SQ-0002": { choiceId: "SO-0001" }
   * }
   */
  const [answers, setAnswers] = useState({});

  // 설문 응답 ID
  const [srvyRspId, setSrvyRspId] = useState("");

  // 현재 단계
  const [currentStep, setCurrentStep] = useState(0);

  // 설문 데이터
  const [survey, setSurvey] = useState(null);

  // 모달 ref
  const dialogRef = useRef();

  // URL 파라미터
  const { surveyId } = useParams();

  // 페이지 이동
  const navigate = useNavigate();

  // 현재 단계의 분야
  const currentField = survey?.fields?.[currentStep];

  /*
   * 설문 상세 조회
   */
  useEffect(() => {
    const fetchSurvey = async () => {
      try {
        const data = await fetchSurveyById(surveyId);

        console.log("설문 상세 데이터", data);

        setSurvey(data);
      } catch (error) {
        console.error("설문 조회 실패", error);
      }
    };

    fetchSurvey();
  }, [surveyId]);

  /*
   * 임시 저장된 answers 복구
   *
   * 새로고침 시 답변 유지
   */
  useEffect(() => {
    // 이미 응답 ID가 있는 경우 재사용
    const savedAnswers = localStorage.getItem(`survey-${surveyId}`);

    // 이미 진행중이면 재사용
    if (savedAnswers) {
      try {
        setAnswers(JSON.parse(savedAnswers));
      } catch (error) {
        console.error("임시 저장 복구 실패", error);
      }
    }
  }, [surveyId]);

  /*
   * 임시 저장된 step 복구
   *
   * 새로고침 시 현재 페이지 유지
   */
  useEffect(() => {
    const savedStep = localStorage.getItem(`survey-step-${surveyId}`);

    if (savedStep) {
      setCurrentStep(parseInt(savedStep));
    }
  }, [surveyId]);

  /*
   * 설문 시작 API 호출
   * - SRVY_RSP 생성
   * - 진행중 응답 재사용
   * - 응답 ID 발급
   */
  useEffect(() => {
    // localStorage key
    const responseKey = `survey-response-${surveyId}`;

    // 기존 응답 ID
    const savedSrvyRspId = localStorage.getItem(responseKey);

    // 이미 진행중이면 재사용
    if (savedSrvyRspId) {
      setSrvyRspId(savedSrvyRspId);
      return;
    }

    const createSurveyResponse = async () => {
      try {
        /*
         * 반드시 surveyId 전달
         */
        const response = await startSurvey(surveyId);

        console.log("설문 시작 응답", response);

        // 서버 응답 방어
        const responseId = response?.srvyRspId;
        const accessToken = response?.accessToken;

        // 응답 ID 필수
        if (!responseId) {
          throw new Error("srvyRspId 없음");
        }

        // 상태 저장
        setSrvyRspId(responseId);

        // localStorage 저장
        localStorage.setItem(responseKey, responseId);

        // 설문 전용 JWT 저장 - 로그인 토큰 덮어쓰기 방지
        if (accessToken) {
          localStorage.setItem(`survey-token-${surveyId}`, accessToken);
        }
      } catch (error) {
        console.error("설문 시작 실패", error);
      }
    };

    createSurveyResponse();
  }, [surveyId]);

  /*
   * 답변 저장 함수
   *
   * 주관식:
   * { answerText: "내용" }
   *
   * 객관식:
   * { choiceId: "SO-0001" }
   */
  const handleChange = (questionId, value, qitemType) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]:
        qitemType === 102 ? { answerText: value } : { choiceId: value },
    }));
  };

  /*
   * 체크박스 처리
   *
   * 현재는 choiceId 단일 구조라
   * 추후 다중선택 대응 예정
   */
  const handleCheckboxChange = (questionId, value, checked) => {
    setAnswers((prev) => {
      const prevArray = prev[questionId]?.choiceIds || [];

      return {
        ...prev,
        [questionId]: {
          choiceIds: checked
            ? [...prevArray, value]
            : prevArray.filter((v) => v !== value),
        },
      };
    });
  };

  // 설문 제출
  const postButtonSubmitHandler = async () => {
    try {
      if (!currentField) {
        throw new Error("현재 step 데이터 없음");
      }

      // 필수 질문 검증
      const requiredQuestions = currentField.questions.filter(
        (question) => question.requiredYn === "Y",
      );

      for (const question of requiredQuestions) {
        const answer = answers[question.srvyQitemId];

        // 주관식
        if (question.qitemType === 102 && !answer?.answerText) {
          alert(`${question.srvyQitem} 문항은 필수입니다.`);
          return;
        }

        // 체크박스
        if (
          question.qitemType === 103 &&
          (!answer?.choiceIds || answer.choiceIds.length === 0)
        ) {
          alert(`${question.srvyQitem} 문항은 필수입니다.`);
          return;
        }

        // 라디오
        if (
          question.qitemType !== 102 &&
          question.qitemType !== 103 &&
          !answer?.choiceId
        ) {
          alert(`${question.srvyQitem} 문항은 필수입니다.`);
          return;
        }
      }

      // 서버 전송 데이터
      const payload = {
        srvyRspId, // 설문 응답 ID
        // 마지막 위치
        lastPositionId: currentField?.questions?.at(-1)?.srvyQitemId ?? null,

        // 답변 변환
        answers: Object.entries(answers).map(([questionId, answer]) => ({
          srvyQitemId: questionId,
          // 주관식
          answerText: answer?.answerText ?? null,
          // 객관식
          choiceId: answer?.choiceId ?? null,
          // 체크박스 (다중 선택) - 추후 구조 변경 예정
          choiceIds: answer?.choiceIds ?? null,
        })),
      };

      console.log("설문 제출 payload", payload);

      // 제출 API 호출
      const response = await createSurvey(surveyId, payload);
      console.log("설문 제출 성공", response);

      alert("설문이 제출되었습니다.");

      // localStorage 삭제
      localStorage.removeItem(`survey-${surveyId}`);
      localStorage.removeItem(`survey-response-${surveyId}`);
      localStorage.removeItem(`survey-token-${surveyId}`);
      localStorage.removeItem(`survey-step-${surveyId}`);

      // 목록 이동
      navigate("/survey");
    } catch (error) {
      console.error("설문 제출 실패", error);

      alert(error.message || "설문 제출 실패");
    }
  };

  // 취소 버튼
  const cancelOnClickHandler = () => {
    const isConfirmed = window.confirm(
      "작성 중인 내용이 저장되지 않을 수 있습니다. 이동하시겠습니까?",
    );

    if (!isConfirmed) {
      return;
    }
    localStorage.removeItem(`survey-${surveyId}`);
    localStorage.removeItem(`survey-step-${surveyId}`);
    localStorage.removeItem(`survey-response-${surveyId}`);

    navigate("/survey");
  };

  /*
   * 임시 저장 모달 오픈
   */
  const openTempSaveModal = () => {
    dialogRef.current?.showModal();
  };

  /*
   * 임시 저장
   *
   * 현재는 localStorage 저장
   * 추후 DB 저장 예정
   */
  const tempSaveHandler = () => {
    localStorage.setItem(`survey-${surveyId}`, JSON.stringify(answers));
    alert("설문이 임시 저장되었습니다.");
  };

  /*
   * answers 변경 시 자동 저장
   */
  useEffect(() => {
    if (!surveyId) return;

    localStorage.setItem(`survey-${surveyId}`, JSON.stringify(answers));
  }, [answers, surveyId]);

  /*
   * currentStep 변경 시 자동 저장
   */
  useEffect(() => {
    if (!surveyId) return;

    localStorage.setItem(`survey-step-${surveyId}`, String(currentStep));
  }, [currentStep, surveyId]);

  // 설문이 없는 경우
  if (!survey?.fields) {
    return <div>로딩중...</div>;
  }

  return (
    <>
      <SurveyDetailLayout
        title={currentField?.srvyFld || "설문 상세"}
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
        {/* 질문 목록 */}
        {currentField?.questions?.map((question, index) => (
          <SurveyQuestionLayout
            key={question.srvyQitemId}
            number={index + 1}
            question={question.srvyQitem}
            required={question.requiredYn === "Y"}
          >
            {/* 주관식 */}
            {question.qitemType === 102 && (
              <InputGroup
                type="textarea"
                name={`question-${question.srvyQitemId}`}
                value={answers[question.srvyQitemId]?.answerText || ""}
                onChange={(e) =>
                  handleChange(
                    question.srvyQitemId,
                    e.target.value,
                    question.qitemType,
                  )
                }
              />
            )}

            {/* 객관식 */}
            {question.qitemType !== 102 && (
              <InputGroup
                type={question.qitemType === 103 ? "checkbox" : "radio"}
                name={`question-${question.srvyQitemId}`}
                value={
                  question.qitemType === 103
                    ? answers[question.srvyQitemId]?.choiceIds || []
                    : answers[question.srvyQitemId]?.choiceId || ""
                }
                onChange={(e) => {
                  const { value, checked } = e.target;

                  // 체크박스
                  if (question.qitemType === 103) {
                    handleCheckboxChange(question.srvyQitemId, value, checked);
                  }

                  // 라디오
                  else {
                    handleChange(
                      question.srvyQitemId,
                      value,
                      question.qitemType,
                    );
                  }
                }}
                options={question.options.map((option) => ({
                  label: option.surveyOption,

                  // 선택지 ID
                  value: option.surveyOptionId,
                }))}
              />
            )}
          </SurveyQuestionLayout>
        ))}

        {/* 하단 버튼 */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          {/* 이전 버튼 */}
          <Button
            text={currentStep === 0 ? "뒤로 가기" : "이전"}
            variant="cancel"
            onClick={() => {
              // 첫 페이지면 목록 이동
              if (currentStep === 0) {
                navigate("/survey");
              }

              // 이전 단계 이동
              else {
                setCurrentStep((prev) => prev - 1);
              }
            }}
          />

          {/* 다음 / 제출 버튼 */}
          <Button
            text={
              currentStep === (survey?.fields?.length || 0) - 1
                ? "제출"
                : "다음"
            }
            onClick={() => {
              // 마지막 단계면 제출
              if (currentStep === survey.fields.length - 1) {
                postButtonSubmitHandler();
              }

              // 다음 단계 이동
              else {
                setCurrentStep((prev) => prev + 1);
              }
            }}
          />
        </div>
      </SurveyDetailLayout>

      {/* 임시 저장 모달 */}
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
