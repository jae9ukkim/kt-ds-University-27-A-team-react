import Select from "../../../components/common/Select/Select";
import styles from "../listAll/SearchInputBox.module.css";

// Select 옵션 데이터
const surveyStatusOptions = [
  { value: "email", name: "이메일" },
  { value: "name", name: "이름" },
];

// 검색
const SearchInputBox = ({
  handleSearch,
  status,
  keyword,
  onStatusChange,
  onKeywordChange,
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
          placeholder="검색어를 입력해주세요."
          className="input"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
        />
      </div>

      <button className="btn btn-primary" onClick={handleSearch}>
        검색
      </button>
    </div>
  );
};
export default SearchInputBox;
