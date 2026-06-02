import styles from "./SurveyProgress.module.css";
import { useMemo } from "react";
import { isAnswered } from "../../../../utils/surveyProgress";
import { calculateProgress } from "../../../../utils/progressCalculator";

const SurveyProgress = ({ survey, answers, currentStep, onStepChange }) => {
  const { progress, answeredCount, total } = useMemo(
    () => calculateProgress(survey, answers),
    [survey, answers],
  );

  return (
    <div className={styles.surveyProgress}>
      {/* 진행률 */}
      <div className={styles.progressText}>
        진행률 {progress}% ({answeredCount}/{total})
      </div>

      {/* progress bar */}
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* step */}
      <div className={styles.stepList}>
        {survey.fields.map((field, index) => {
          const isCurrent = currentStep === index;

          const isCompleted = field.questions.every((q) =>
            isAnswered(q, answers[q.srvyQitemId]),
          );

          return (
            <button
              key={field.srvyFldId || index}
              type="button"
              className={[
                styles.stepBtn,
                isCompleted && styles.completed,
                isCurrent && styles.current,
              ]
                .filter(Boolean)
                .join(" ")}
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
