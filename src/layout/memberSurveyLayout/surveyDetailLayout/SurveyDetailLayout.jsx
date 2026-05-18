import styles from "./SurveyDetailLayout.module.css";

// 공통 레이아웃
const SurveyDetailLayout = ({ title, actions, children }) => {
  return (
    <div>
      {/* 상단 영역 */}
      <div className={styles.surveyHeader}>
        <h1 className={styles.surveyTitle}>{title}</h1>

        {/* 우측 액션 버튼 */}
        <div className={styles.actions}>{actions}</div>
      </div>

      {/* 설문 내용 */}
      <div className={styles.surveyContent}>{children}</div>
    </div>
  );
};

export default SurveyDetailLayout;
