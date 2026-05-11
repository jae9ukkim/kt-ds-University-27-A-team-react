import styles from "./SurveyCard.module.css";

// 설문 카드 컴포넌트
const SurveyCard = ({ title, startDate, endDate, status }) => {
  // 상태 텍스트 반환 함수
  const getStatusText = () => {
    if (status === "IN_PROGRESS") {
      return "응답 중";
    }

    if (status === "NOT_STARTED") {
      return "미응답";
    }

    if (status === "SUBMITTED") {
      return "제출 완료";
    }

    if (status === "EXPIRED") {
      return "기간 종료";
    }
  };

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
        <span className={styles.status}>{getStatusText()}</span>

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

export default SurveyCard;
