import styles from "./Card.module.css";

// 카드 컴포넌트
const Card = ({ surveys }) => {
  // 버튼 텍스트 반환 함수
  const getButtonText = () => {
    if (status === "IN_PROGRESS") {
      return "이어서 응답하기";
    }

    if (status === "NOT_STARTED") {
      return "설문 참여하기";
    }

    if (status === "SUBMITTED") {
      return "제출 완료";
    }

    if (status === "EXPIRED") {
      return "참여 불가";
    }
  };

  return (
    <div className={styles.surveyCard}>
      <div className={styles.cardTop}>
        <span className={styles.status}>{surveys.status}</span>

        <h3>{surveys.title}</h3>
      </div>

      <div className={styles.date}>
        {surveys.startDate} ~ {surveys.endDate}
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
