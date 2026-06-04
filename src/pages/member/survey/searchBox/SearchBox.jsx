import Select from "@common/Select/Select";
import styles from "../../../../components/member/survey/SearchBox.module.css";

// Select 옵션 데이터
const surveyStatusOptions = [
  { value: "all", name: "전체" },
  { value: "IN_PROGRESS", name: "작성 중" },
  { value: "SUBMITTED", name: "제출 완료" },
  { value: "CANCELED", name: "작성 취소" },
];

// 검색
const SearchBox = ({
  status,
  searchKeyword,
  onStatusChange,
  onSearchKeywordChange,
  onSearch,
}) => {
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
          value={searchKeyword}
          onChange={(e) => onSearchKeywordChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onSearch();
            }
          }}
        />
      </div>

      <button className="btn btn-primary" onClick={onSearch}>
        검색
      </button>
    </div>
  );
};
export default SearchBox;
