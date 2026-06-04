import styles from "./SurveyProgress.module.css";

// 답변 여부 체크
const isAnswered = (question, answer) => {
  // 필수 아니면 자동 완료 처리
  if (question.requiredYn !== "Y") {
    return true;
  }

  // 답변 없음
  if (!answer) {
    return false;
  }

  // 주관식
  if (question.qitemType === 102) {
    return !!answer?.answerText?.trim();
  }

  // 체크박스
  if (question.qitemTypeName === "다중선택형") {
    return Array.isArray(answer?.choiceIds) && answer.choiceIds.length > 0;
  }

  // 라디오/척도형
  return !!answer?.choiceId;
};

// 설문 진행 현황
const SurveyProgress = ({ survey, answers, currentStep, onStepChange }) => {
  // 전체 필수 문항 수
  const totalQuestions = survey.fields
    .flatMap((field) => field.questions)
    .filter((question) => question.requiredYn === "Y").length;

  // 완료된 필수 문항 수
  const answeredQuestions = survey.fields
    .flatMap((field) => field.questions)
    .filter((question) =>
      isAnswered(question, answers[question.srvyQitemId]),
    ).length;

  const progress =
    totalQuestions === 0
      ? 0
      : Math.round((answeredQuestions / totalQuestions) * 100);

  return (
    <div className={styles.surveyProgress}>
      {/* 진행률 */}
      <div className={styles.progressText}>
        진행률 {progress}% ({answeredQuestions}/{totalQuestions})
      </div>

      {/* 진행 바 */}
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* 분야 이동 */}
      <div className={styles.stepList}>
        {survey.fields.map((field, index) => {
          const isCompleted = field.questions.every((question) =>
            isAnswered(question, answers[question.srvyQitemId]),
          );

          const isCurrent = currentStep === index;

          return (
            <button
              key={field.srvyFldId || index}
              type="button"
              className={`
                ${styles.stepBtn}
                ${isCompleted ? styles.completed : ""}
                ${isCurrent ? styles.current : ""}
              `}
              onClick={() => onStepChange(index)}
            >
              {index + 1}. {field.srvyFld}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SurveyProgress;
