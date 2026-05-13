import styles from "./SearchBox .module.css";

// 검색
const SearchBox = () => {
  return (
    <div className={styles.searchBox}>
      <div className={styles.searchGroup}>
        <select className="input">
          <option>전체</option> <option>응답 중</option>
          <option>제출 완료</option>
        </select>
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
