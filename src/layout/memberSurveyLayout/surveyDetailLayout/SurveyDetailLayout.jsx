import styles from "./SurveyDetailLayout.module.css";

// 공통 레이아웃
const SurveyDetailLayout = ({ title, children }) => {
  return (
    <div>
      <h1 className={styles.surveyTitle}>{title}</h1>

      <div className={styles.surveyContent}>{children}</div>
    </div>
  );
};

export default SurveyDetailLayout;
