import styles from "./SurveyDetailLayout.module.css";

// 공통 레이아웃
const SurveyDetailLayout = ({
  title,
  actions,
  children,
  stickyContent,
  statusMessage,
  statusMessageClass,
}) => {
  return (
    <div className={styles.container}>
      {/* 상단 영역 */}
      <div className={styles.stickyHeader}>
        <div className={styles.surveyHeader}>
          <div className={styles.surveyInfo}>
            <h1 className={styles.surveyTitle}>{title}</h1>

            {statusMessage && (
              <p
                className={`${styles.statusMessage} ${styles[statusMessageClass] || ""}`}
              >
                {statusMessage}
              </p>
            )}
          </div>

          <div className={styles.actions}>{actions}</div>
        </div>

        {/* 진행률 */}
        {stickyContent}
      </div>

      {/* 설문 내용 */}
      <div className={styles.surveyContent}>{children}</div>
    </div>
  );
};

export default SurveyDetailLayout;
