import styles from "./SurveyLayout.module.css";

// 공통 레이아웃
const SurveyLayout = ({ title, children }) => {
  return (
    <div className={styles.surveyLayout}>
      <h1 className={styles.surveyTitle}>{title}</h1>

      <div className={styles.surveyContent}>{children}</div>
    </div>
  );
};

export default SurveyLayout;
