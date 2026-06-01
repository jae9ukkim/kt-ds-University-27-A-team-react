import Select from "../../../components/common/Select/Select";
import styles from "./MemberSearchBox.module.css";

// Select 옵션 데이터
const MembersurveyStatusOptions = [
  { value: "all", name: "전체" },
  { value: "IN_PROGRESS", name: "작성 중" },
  { value: "SUBMITTED", name: "제출 완료" },
  { value: "CANCELED", name: "작성 취소" },
];

// 검색
const MemberSearchBox = ({
  status,
  keyword,
  onStatusChange,
  onKeywordChange,
}) => {
  return (
    <div className={styles.searchBox}>
      <div className={styles.searchGroup}>
        <Select
          options={MembersurveyStatusOptions}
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
export default MemberSearchBox;
