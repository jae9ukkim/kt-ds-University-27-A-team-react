import Select from "../../../common/Select/Select";
import styles from "./SearchBox.module.css";

// 검색
const SearchBox = () => {
  // Select 옵션 데이터
  const surveyStatusOptions = [
    { value: "all", name: "전체" },
    { value: "waiting", name: "응답 중" },
    { value: "complete", name: "제출 완료" },
  ];

  return (
    <div className={styles.searchBox}>
      <div className={styles.searchGroup}>
        <Select options={surveyStatusOptions} variant="primary" />
      </div>
      <div className={styles.searchGroup}>
        <input
          type="text"
          placeholder="설문명을 입력하세요."
          className="input"
        />
      </div>
      <button className="btn btn-primary">검색</button>
    </div>
  );
};
export default SearchBox;
