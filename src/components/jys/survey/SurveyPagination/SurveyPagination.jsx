import styles from "./SurveyPagination.module.css";

// 페이지네이션 컴포넌트
const SurveyPagination = () => {
  return (
    <div className={styles.pagination}>
      <button>{"<"}</button>

      <button className={styles.active}>1</button>

      <button>2</button>

      <button>3</button>

      <button>{">"}</button>
    </div>
  );
};

export default SurveyPagination;
