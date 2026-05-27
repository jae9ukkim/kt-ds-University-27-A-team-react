import styles from "./Card.module.css";

// 사용 방법 - SurveyMainPage 확인
const Card = ({ survey }) => {
  // 데이터가 없을 경우를 대비한 안전장치
  if (!survey) return null;

  const { title, startDate, endDate, status } = survey;

  // 버튼 텍스트 반환 로직 (변수명을 status로 통일)
  const getButtonText = () => {
    if (status === "IN_PROGRESS") return "이어서 응답하기";
    if (status === "NOT_STARTED") return "설문 참여하기";
    if (status === "SUBMITTED") return "제출 완료";
    if (status === "EXPIRED") return "참여 불가";
    return "확인";
  };

  return (
    <div className={styles.surveyCard}>
      <div className={styles.cardTop}>
        {status && <span className={styles.status}>{status}</span>}
        <h3>{title}</h3>
      </div>

      <div className={styles.date}>
        {startDate} ~ {endDate}
      </div>

      <button
        className={styles.actionButton}
        disabled={status === "SUBMITTED" || status === "EXPIRED"}
      >
        {getButtonText()}
      </button>
    </div>
  );
};

export default Card;
