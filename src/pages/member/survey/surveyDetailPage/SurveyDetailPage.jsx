import { useNavigate, useParams } from "react-router-dom";
import SurveyQuestionLayout from "../../../../layout/memberSurveyLayout/surveyQuestionLayout/SurveyQuestionLayout";
import SurveyDetailLayout from "../../../../layout/memberSurveyLayout/surveyDetailLayout/SurveyDetailLayout";
import SurveyProgress from "./SurveyProgress";
import Button from "../../../../components/common/button/Button";
import InputGroup from "../../../../components/common/inputGroup/InputGroup";
import Textarea from "../../../../components/common/textarea/Textarea";
import Modal from "../../../../components/common/Modal/Modal";

// hooks
import { useSurvey } from "../../../../hooks/useSurvey";
import { useSurveyAnswers } from "../../../../hooks/useSurveyAnswers";
import { useSurveyStep } from "../../../../hooks/useSurveyStep";
import { useSurveySubmit } from "../../../../hooks/useSurveySubmit";

// utils
import { createStorageKeys } from "../../../../utils/surveyStorage";
import { validateStep } from "../../../../utils/surveyValidator";
import { QUESTION_TYPE } from "../../../../utils/surveyConstants";
import { useEffect } from "react";

const SurveyDetailPage = () => {
  const { surveyId } = useParams();
  const navigate = useNavigate();

  /* Survey 기본 정보 */
  const {
    survey,
    answersFromServer,
    isViewMode,
    isExpired,
    srvyRspId,
    statusMessageClass,
  } = useSurvey(surveyId);

  const goBack = () => navigate(-1);

  const STORAGE_KEYS = createStorageKeys(surveyId);

  /* 답변 상태 */
  const { answers, setAnswers, handleChange, handleCheckboxChange } =
    useSurveyAnswers(surveyId, isViewMode, answersFromServer);

  /* 단계 관리 */
  const { currentStep, moveStep, setCurrentStep } = useSurveyStep(
    surveyId,
    survey?.fields?.length,
    isViewMode,
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentStep]);

  const currentField = survey?.fields?.[currentStep];

  /* 제출 / 저장 / 취소 */
  const {
    dialogRef,
    modalType,
    isSubmitting,
    openSaveModal,
    openSubmitModal,
    openCancelModal,
    confirmAction,
  } = useSurveySubmit({
    surveyId,
    srvyRspId,
    currentStep,
    currentField,
    answers,
    storageKeys: STORAGE_KEYS,
    goBack,
    isViewMode,
  });

  /* validation */
  const validateCurrentStep = () => validateStep(currentField, answers);

  if (!survey?.fields?.length) {
    return <div>로딩중...</div>;
  }

  const getModalTitle = () => {
    switch (modalType) {
      case "SAVE":
        return "임시저장 하시겠습니까?";

      case "SUBMIT":
        return "설문을 제출하시겠습니까?";

      case "CANCEL":
        return "설문을 취소하시겠습니까?";

      default:
        return "";
    }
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
            <Button text="닫기" variant="cancel" onClick={goBack} />
          ) : (
            <>
              <Button
                text="임시 저장"
                variant="outline"
                disabled={isSubmitting}
                onClick={openSaveModal}
              />
              <Button
                text="취소"
                variant="cancel"
                disabled={isSubmitting}
                onClick={openCancelModal}
              />
            </>
          )
        }
        stickyContent={
          <SurveyProgress
            survey={survey}
            answers={answers}
            currentStep={currentStep}
            onStepChange={(nextStep) => {
              if (nextStep > currentStep) {
                const isValid = validateCurrentStep();

                if (!isValid) {
                  return;
                }
              }

              moveStep(nextStep);
            }}
          />
        }
      >
        {/* 질문 리스트 */}
        {currentField?.questions?.map((question, index) => (
          <SurveyQuestionLayout
            key={question.srvyQitemId}
            number={index + 1}
            question={question.srvyQitem}
            required={question.requiredYn === "Y"}
          >
            {/* INPUT */}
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

            {/* RADIO / SCALE */}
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
                options={question.options.map((opt) => ({
                  label: opt.label,
                  value: opt.srvyOptionId,
                }))}
              />
            )}

            {/* CHECKBOX */}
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
                options={question.options.map((opt) => ({
                  label: opt.label,
                  value: opt.srvyOptionId,
                }))}
              />
            )}
          </SurveyQuestionLayout>
        ))}

        {/* 하단 버튼 */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <Button
            text={currentStep === 0 ? "뒤로 가기" : "이전"}
            variant="cancel"
            disabled={isSubmitting}
            onClick={() => {
              if (currentStep === 0) {
                goBack();
              } else {
                setCurrentStep((prev) => prev - 1);
              }
            }}
          />

          {survey?.srvyRspStatus !== "SUBMITTED" &&
            survey?.srvyRspStatus !== "CANCELED" && (
              <Button
                text={
                  currentStep === survey.fields.length - 1
                    ? isExpired
                      ? "닫기"
                      : "제출"
                    : "다음"
                }
                disabled={isSubmitting}
                onClick={async () => {
                  if (isExpired && currentStep === survey.fields.length - 1) {
                    goBack();
                    return;
                  }

                  if (!isViewMode) {
                    const isValid = validateCurrentStep();
                    if (!isValid) return;
                  }

                  if (currentStep === survey.fields.length - 1) {
                    openSubmitModal();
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
        title={getModalTitle()}
        onConfirm={confirmAction}
      >
        <p>확인을 누르면 진행됩니다.</p>
      </Modal>
    </>
  );
};

export default SurveyDetailPage;
