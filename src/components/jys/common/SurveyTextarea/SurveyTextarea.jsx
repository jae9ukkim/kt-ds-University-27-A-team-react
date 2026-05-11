import styles from "./SurveyTextarea.module.css";

// 서술형_입력형
const SurveyTextarea = ({ placeholder }) => {
  return (
    <textarea className={styles.surveyTextarea} placeholder={placeholder} />
  );
};

export default SurveyTextarea;
