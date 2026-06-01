import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import SurveyQuestionLayout from "../../../../layout/memberSurveyLayout/surveyQuestionLayout/SurveyQuestionLayout";
import SurveyDetailLayout from "../../../../layout/memberSurveyLayout/surveyDetailLayout/SurveyDetailLayout";
import SurveyProgress from "./SurveyProgress";
import Button from "../../../../components/common/button/Button";
import InputGroup from "../../../../components/common/inputGroup/InputGroup";
import Modal from "../../../../components/common/Modal/Modal";
import {
  cancelSurvey,
  createSurvey,
  fetchSurveyById,
  saveSurveyDraft,
  startSurvey,
} from "../fetch/fetchSurveys";
import { isSurveyExpired } from "../data/surveyColumns";
import Textarea from "../../../../components/common/textarea/Textarea";

// 설문 상세 페이지
const SurveyDetailPage = () => {
  // 설문 응답 ID
  const [srvyRspId, setSrvyRspId] = useState("");

  // 현재 단계
  const [currentStep, setCurrentStep] = useState(0);

  // 설문 데이터
  const [survey, setSurvey] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false); // 제출 상태

  // 모달 ref
  const dialogRef = useRef();

  // URL 파라미터
  const { surveyId } = useParams();

  // 페이지 이동
  const navigate = useNavigate();

  const QUESTION_TYPE = {
    INPUT: "입력형", // 주관식
    RADIO: "선택형", // 객관식 - 단일  선택
    CHECKBOX: "다중선택형", // 객관식 - 복수 선택
    SCALE: "척도형",
  };

  const goBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/survey");
    }
  };

  const STORAGE_KEYS = {
    ANSWERS: `survey-${surveyId}`,
    STEP: `survey-step-${surveyId}`,
    RESPONSE: `survey-response-${surveyId}`,
    TOKEN: `survey-token-${surveyId}`,
  };

  const clearStorage = () => {
    localStorage.removeItem(STORAGE_KEYS.ANSWERS);
    localStorage.removeItem(STORAGE_KEYS.STEP);
    localStorage.removeItem(STORAGE_KEYS.RESPONSE);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
  };

  /*
   * answers 상태 구조
   * {
   *   "SQ-0001": { answerText: "좋았습니다." },
   *   "SQ-0002": { choiceId: "SO-0001" }
   * }
   * 다중 선택:
   * {
   *    "SQ-0003": {
   *    choiceIds: ["SO-0001", "SO-0002"]
   *    }
   * }
   *
   * answers 초기값을 localStorage에서 바로 복구
   * F5 새로고침 시 깜빡임 방지
   */
  const [answers, setAnswers] = useState(() => {
    try {
      const savedAnswers = localStorage.getItem(STORAGE_KEYS.ANSWERS);

      return savedAnswers ? JSON.parse(savedAnswers) : {};
    } catch (error) {
      console.error("초기 answers 상태 설정 실패", error);
      return {};
    }
  });

  // 설문 상태 기반으로 완전 읽기 전용 모드 정의
  const isExpired = survey?.endDt ? isSurveyExpired(survey.endDt) : false;

  // 설문 상태가 제출/취소/기간 종료 중 하나면 읽기 전용 모드
  const isViewMode =
    survey?.srvyRspStatus === "SUBMITTED" ||
    survey?.srvyRspStatus === "CANCELED" ||
    survey?.srvyRspStatus === "EXPIRED" ||
    isExpired;

  // 현재 단계의 분야
  const currentField = survey?.fields?.[currentStep];

  // 설문 상세 조회 - 제출 또는 진행중인 설문만 조회
  useEffect(() => {
    const fetchSurvey = async () => {
      try {
        const data = await fetchSurveyById(surveyId);

        // 서버 데이터 기준으로 바로 계산
        const expired = isSurveyExpired(data?.endDt);

        setSurvey(data);

        // 제출/취소 상태면 서버 답변으로 덮어쓰기
        if (
          data?.srvyRspStatus === "SUBMITTED" ||
          data?.srvyRspStatus === "CANCELED" ||
          expired
        ) {
          const parsedAnswers = {};

          data.fields?.forEach((field) => {
            field.questions?.forEach((question) => {
              const questionAnswers = question.answers || [];

              if (!questionAnswers.length) {
                return;
              }

              const isCheckbox =
                question.qitemTypeName === QUESTION_TYPE.CHECKBOX;

              // 체크박스
              if (isCheckbox) {
                parsedAnswers[question.srvyQitemId] = {
                  choiceIds: questionAnswers
                    .map((answer) => answer.choiceId)
                    .filter(Boolean),
                };
              }

              // 주관식 / 라디오
              else {
                const answer = questionAnswers[0];

                parsedAnswers[question.srvyQitemId] = {
                  answerText: answer?.answerText ?? "",
                  choiceId: answer?.choiceId ?? "",
                };
              }
            });
          });

          setAnswers(parsedAnswers);
        }
      } catch (error) {
        console.error("설문 조회 실패", error);
      }
    };

    fetchSurvey();
  }, [surveyId]);

  // currentStep 복구 - 페이지 이동이나 새로고침 시 현재 단계 유지
  // localStorage에서 survey-step-{surveyId} 키로 저장된 단계 복구
  useEffect(() => {
    if (!survey?.fields) {
      return;
    }

    const savedStep = localStorage.getItem(STORAGE_KEYS.STEP);

    // 저장된 단계가 있으면 복구 (숫자로 변환 후 유효성 검사)
    if (savedStep !== null) {
      const parsedStep = Number(savedStep);

      // 유효한 단계인지 확인 (0 이상, 설문의 분야 수 미만)
      if (
        !Number.isNaN(parsedStep) &&
        parsedStep >= 0 &&
        parsedStep < (survey?.fields?.length || 0)
      ) {
        setCurrentStep(parsedStep);
      }
    }
  }, [surveyId, survey?.fields?.length]);

  // currentStep 변경 시 스크롤 맨 위로 이동
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [currentStep]);

  /*
   * 설문 시작 API 호출
   * - SRVY_RSP 생성
   * - 진행중 응답 재사용
   * - 응답 ID 발급
   */

  // 설문 시작 - 설문 조회 후 자동 실행
  useEffect(() => {
    // 설문 없으면 실행 X
    if (!survey) return;

    // 읽기 전용이면 실행 X
    if (isViewMode) return;

    // 이미 응답 ID 있으면 실행 X
    if (srvyRspId) return;

    const saved = localStorage.getItem(STORAGE_KEYS.RESPONSE);
    if (saved) {
      setSrvyRspId(saved);
      return;
    }

    const run = async () => {
      try {
        const response = await startSurvey(surveyId);
        if (!response?.srvyRspId) {
          throw new Error("srvyRspId 없음");
        }

        setSrvyRspId(response.srvyRspId);
        localStorage.setItem(STORAGE_KEYS.RESPONSE, response.srvyRspId);

        if (response?.accessToken) {
          localStorage.setItem(STORAGE_KEYS.TOKEN, response.accessToken);
        }
      } catch (error) {
        console.error("설문 시작 실패", error);
      }
    };

    run();
  }, [survey, surveyId, isViewMode, srvyRspId]);

  console.log("srvyRspStatus:", survey?.srvyRspStatus);
  console.log("expired:", isExpired);
  console.log("viewMode:", isViewMode);

  // answers 변경 시 localStorage에 자동 저장
  useEffect(() => {
    if (!surveyId || isViewMode) {
      return;
    }

    localStorage.setItem(STORAGE_KEYS.ANSWERS, JSON.stringify(answers));
  }, [answers, surveyId, isViewMode]);

  // currentStep 변경 시 localStorage에 자동 저장
  useEffect(() => {
    if (!surveyId || isViewMode) {
      return;
    }

    localStorage.setItem(STORAGE_KEYS.STEP, String(currentStep));
  }, [currentStep, surveyId, isViewMode]);

  /*
   * 답변 저장 함수
   *
   * 주관식:
   * { answerText: "내용" }
   *
   * 객관식:
   * { choiceId: "SO-0001" }
   */
  const handleChange = (questionId, value, qitemTypeName) => {
    // VIEW MODE에서는 절대 수정 불가
    if (isViewMode) {
      return;
    }

    setAnswers((prev) => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        ...(qitemTypeName === QUESTION_TYPE.INPUT
          ? { answerText: value }
          : { choiceId: value }),
      },
    }));
  };

  // 체크박스 처리- 현재는 choiceId 단일 구조
  const handleCheckboxChange = (questionId, value, checked) => {
    if (isViewMode) {
      return;
    }

    setAnswers((prev) => {
      const current = prev[questionId]?.choiceIds || [];

      let updated = [];

      if (checked) {
        updated = current.includes(value) ? current : [...current, value];
      } else {
        updated = current.filter((id) => id !== value);
      }

      return {
        ...prev,
        [questionId]: {
          choiceIds: updated,
        },
      };
    });
  };

  // 현재 step 유효성 검사만 담당
  const validateCurrentStep = () => {
    if (!currentField) {
      return false;
    }

    const requiredQuestions = currentField.questions.filter(
      (question) => question.requiredYn === "Y",
    );

    for (const question of requiredQuestions) {
      const answer = answers[question.srvyQitemId];
      const isSubjective = question.qitemTypeName === QUESTION_TYPE.INPUT;

      const isCheckbox = question.qitemTypeName === QUESTION_TYPE.CHECKBOX;

      // 주관식
      if (isSubjective && !answer?.answerText?.trim()) {
        alert(`${question.srvyQitem} 문항은 필수입니다.`);
        return false;
      }

      // 체크박스
      if (isCheckbox && (!answer?.choiceIds || answer.choiceIds.length === 0)) {
        alert(`${question.srvyQitem} 문항은 필수입니다.`);
        return false;
      }

      // 라디오
      if (!isSubjective && !isCheckbox && !answer?.choiceId) {
        alert(`${question.srvyQitem} 문항은 필수입니다.`);
        return false;
      }
    }

    return true;
  };

  // 제출 및 임시 저장 시 공통으로 사용할 페이로드 생성 함수
  const createPayload = () => ({
    srvyRspId,
    lastPositionStep: currentStep,
    lastPositionId: currentField?.questions?.at(-1)?.srvyQitemId ?? null,

    answers: Object.entries(answers).flatMap(([questionId, answer]) => {
      // 체크박스
      if (answer?.choiceIds && Array.isArray(answer.choiceIds)) {
        // 빈 배열이면 skip
        if (answer.choiceIds.length === 0) {
          return [];
        }
        return answer.choiceIds.map((choiceId) => ({
          srvyQitemId: questionId,
          answerText: null,
          choiceId,
        }));
      }

      // 나머지
      return [
        {
          srvyQitemId: questionId,
          answerText: answer?.answerText ?? null,
          choiceId: answer?.choiceId ?? null,
        },
      ];
    }),
  });

  // 설문 제출
  const submitSurvey = async () => {
    if (isViewMode || isSubmitting) return;

    try {
      setIsSubmitting(true);

      if (!srvyRspId) {
        return;
      }

      const payload = createPayload();
      await createSurvey(surveyId, payload);

      alert("설문이 제출되었습니다.");

      clearStorage();

      goBack();
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 취소 버튼
  const cancelOnClickHandler = async () => {
    if (isViewMode || isSubmitting) return;

    const isConfirmed = window.confirm(
      "설문을 취소하시겠습니까?\n취소 시 다시 응답할 수 없습니다.",
    );

    if (!isConfirmed) {
      return;
    }

    try {
      setIsSubmitting(true);

      // 서버 상태 변경
      await cancelSurvey(surveyId);

      clearStorage();

      alert("설문 응답이 취소되었습니다.");

      // 목록 이동
      goBack();
    } catch (error) {
      console.error("설문 취소 실패", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  /*
   * 임시 저장 모달 오픈
   */
  const openTempSaveModal = () => {
    if (isViewMode) return;
    dialogRef.current?.showModal();
  };

  /*
   * 현재는 localStorage 저장
   * 추후 DB 저장 예정
   */
  const tempSaveHandler = async () => {
    if (isViewMode || isSubmitting) return;

    try {
      setIsSubmitting(true); // 임시 저장 중에는 제출 방지

      const payload = createPayload();

      await saveSurveyDraft(surveyId, payload);

      alert("임시 저장 완료되었습니다.");
    } catch (error) {
      console.error("임시 저장 실패", error);
      alert("임시 저장 실패");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 상태 메시지 클래스 계산
  const statusMessageClass =
    survey?.srvyRspStatus === "SUBMITTED"
      ? "complete"
      : survey?.srvyRspStatus === "CANCELED"
        ? "canceled"
        : survey?.srvyRspStatus === "EXPIRED" || isExpired
          ? "expired"
          : "progress";

  // 설문이 없는 경우 로딩 표시
  if (!survey?.fields?.length) {
    return <div>로딩중...</div>;
  }

  const moveStep = (nextStep) => {
    // 미래 단계 강제 점프 방지
    if (nextStep > currentStep + 1) {
      return;
    }

    if (nextStep > currentStep) {
      const isValid = validateCurrentStep();
      if (!isValid) {
        return;
      }
    }

    setCurrentStep(nextStep);
  };

  return (
    <>
      <SurveyDetailLayout
        title={survey?.srvyTtl || "설문 상세"}
        statusMessageClass={statusMessageClass}
        statusMessage={
          survey?.srvyRspStatus === "SUBMITTED"
            ? "제출 완료된 설문입니다."
            : survey?.srvyRspStatus === "CANCELED"
              ? "취소된 설문입니다."
              : survey?.srvyRspStatus === "EXPIRED" || isExpired
                ? "기간 종료된 설문입니다."
                : ""
        }
        actions={
          isViewMode ? (
            <Button text="닫기" variant="cancel" onClick={() => goBack()} />
          ) : (
            <>
              <Button
                text="임시 저장"
                variant="outline"
                disabled={isSubmitting}
                onClick={openTempSaveModal}
              />

              <Button
                text="취소"
                variant="cancel"
                disabled={isSubmitting}
                onClick={cancelOnClickHandler}
              />
            </>
          )
        }
        stickyContent={
          <SurveyProgress
            survey={survey}
            answers={answers}
            currentStep={currentStep}
            onStepChange={moveStep}
          />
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
            {question.qitemTypeName === QUESTION_TYPE.INPUT && (
              <Textarea
                disabled={isViewMode}
                value={answers[question.srvyQitemId]?.answerText || ""}
                onChange={(e) =>
                  handleChange(
                    question.srvyQitemId,
                    e.target.value,
                    question.qitemTypeName,
                  )
                }
              />
            )}

            {/* 라디오 / 척도형 - 선택형, 척도형 */}
            {(question.qitemTypeName === QUESTION_TYPE.RADIO ||
              question.qitemTypeName === QUESTION_TYPE.SCALE) && (
              <InputGroup
                type="radio"
                disabled={isViewMode}
                name={`question-${question.srvyQitemId}`}
                value={answers[question.srvyQitemId]?.choiceId || ""}
                onChange={(e) =>
                  handleChange(
                    question.srvyQitemId,
                    e.target.value,
                    question.qitemTypeName,
                  )
                }
                options={question.options.map((option) => ({
                  label: option.label,
                  value: option.srvyOptionId,
                }))}
              />
            )}

            {/* 체크박스 객관식 - 복수 선택 */}
            {question.qitemTypeName === QUESTION_TYPE.CHECKBOX && (
              <InputGroup
                type="checkbox"
                disabled={isViewMode}
                name={`question-${question.srvyQitemId}`}
                value={answers[question.srvyQitemId]?.choiceIds || []}
                onChange={(e) => {
                  const { value, checked } = e.target;

                  handleCheckboxChange(question.srvyQitemId, value, checked);
                }}
                options={question.options.map((option) => ({
                  label: option.label,
                  value: option.srvyOptionId, // 선택한 id 값이 서버에 전달되어야 함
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
            disabled={isSubmitting}
            onClick={() => {
              // 첫 페이지면 목록 이동
              if (currentStep === 0) {
                goBack();
              }

              // 이전 단계 이동
              else {
                setCurrentStep((prev) => prev - 1);
              }
            }}
          />

          {/* 다음 / 제출 버튼 */}
          {survey?.srvyRspStatus !== "SUBMITTED" &&
            survey?.srvyRspStatus !== "CANCELED" && (
              <Button
                text={
                  currentStep === (survey?.fields?.length || 0) - 1
                    ? isExpired
                      ? "닫기"
                      : "제출"
                    : "다음"
                }
                disabled={isSubmitting} // 제출 중에는 버튼 비활성화
                onClick={async () => {
                  // 기간 종료 상태면 마지막 페이지에서 그냥 나가기
                  if (
                    isExpired &&
                    currentStep === (survey?.fields?.length || 0) - 1
                  ) {
                    goBack();
                    return;
                  }

                  // 읽기 전용 아닐 때만 검증
                  if (!isViewMode) {
                    const isValid = validateCurrentStep();
                    if (!isValid) return;
                  }

                  // 마지막 단계
                  if (currentStep === (survey?.fields?.length || 0) - 1) {
                    await submitSurvey();
                  } else {
                    setCurrentStep((prev) => prev + 1);
                  }
                }}
              />
            )}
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
