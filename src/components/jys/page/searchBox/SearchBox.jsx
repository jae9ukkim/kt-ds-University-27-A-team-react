import Select from "../../../common/Select/Select";
import styles from "./SearchBox.module.css";

// Select 옵션 데이터
const surveyStatusOptions = [
  { value: "all", name: "전체" },
  { value: "응답 중", name: "응답 중" },
  { value: "미응답", name: "미응답" },
  { value: "제출 완료", name: "제출 완료" },
  { value: "기간 종료", name: "기간 종료" },
];

// 검색
const SearchBox = ({ status, keyword, onStatusChange, onKeywordChange }) => {
  return (
    <div className={styles.searchBox}>
      <div className={styles.searchGroup}>
        <Select
          options={surveyStatusOptions}
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          variant="primary"
        />
      </div>

      <div className={styles.searchGroup}>
        <input
          type="text"
          placeholder="설문명을 입력하세요."
          className="input"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
        />
      </div>

      <button className="btn btn-primary">검색</button>
    </div>
  );
};
export default SearchBox;
