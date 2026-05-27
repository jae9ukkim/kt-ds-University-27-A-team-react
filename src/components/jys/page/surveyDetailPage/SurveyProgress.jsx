import styles from "./SurveyProgress.module.css";

// 설문 진행 현황
const SurveyProgress = ({ survey, answers, currentStep, onStepChange }) => {
  // 전체 문항 수
  const totalQuestions = survey.fields.flatMap(
    (field) => field.questions,
  ).length;

  // 응답 완료 문항 수
  const answeredQuestions = survey.fields
    .flatMap((field) => field.questions)
    .filter((question) => {
      const answer = answers[question.srvyQitemId];

      // 주관식
      if (question.qitemType === 102) {
        return answer?.answerText?.trim();
      }

      // 객관식
      return answer?.choiceId;
    }).length;

  // 진행률 계산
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
          // 분야 완료 여부
          const isCompleted = field.questions.every((question) => {
            const answer = answers[question.srvyQitemId];

            // 주관식
            if (question.qitemType === 102) {
              return answer?.answerText?.trim();
            }

            // 객관식
            return answer?.choiceId;
          });

          // 현재 분야 여부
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
