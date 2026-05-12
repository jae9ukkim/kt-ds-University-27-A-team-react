import styles from "./SurveyQuestionLayout.module.css";

// 설문 질문 컴포넌트
const SurveyQuestionLayout = ({
  number, // 질문 번호
  question, // 질문 내용
  required, // 필수 여부
  children, // 질문 내부에 들어갈 입력 컴포넌트
}) => {
  return (
    // 질문 전체 영역
    <div className={styles.surveyQuestion}>
      <div className={styles.questionTitle}>
        {/* 질문 번호 */}
        <span>{number}.</span>

        {/* 질문 내용 */}
        <span>{question}</span>

        {/* 필수 질문 표시 */}
        {required && <span className={styles.required}>필수</span>}
      </div>

      {/* 질문 입력 영역 */}
      <div className={styles.questionBody}>{children}</div>
    </div>
  );
};

export default SurveyQuestionLayout;
