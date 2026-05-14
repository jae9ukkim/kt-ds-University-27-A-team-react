import { useMemo, useState } from "react";
import Pagination from "../../../common/pagination/Pagination";
import Table from "../../../common/table/Table";
import styles from "./SurveyListTemplate.module.css";
import SearchBox from "../searchBox/SearchBox";
import createSurveyTableColumns from "../../data/createSurveyTableColumns";

// 설문 공통 컴포넌트
const SurveyListTemplate = ({ title, description, columns, data }) => {
  // 삭제 / 취소를 위한
  const [surveyData, setSurveyData] = useState(data);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isEditMode, setIsEditMode] = useState(false);
  // input checkBox 나타나기
  const tableColumns = useMemo(() => {
    if (!isEditMode) return columns;

    return createSurveyTableColumns(columns, selectedIds, setSelectedIds);
  }, [isEditMode, columns, selectedIds, setSelectedIds]);

  // 검색 상태
  const [status, setStatus] = useState("all");
  const [keyword, setKeyword] = useState("");

  // 페이지 상태
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 10; // 한 페이지에 10개씩 보여줌

  // 필터링
  const filteredData = useMemo(() => {
    return surveyData.filter((item) => {
      const statusMatch =
        status === "all" || item.status.trim() === status.trim();

      const keywordMatch = item.title
        .trim()
        .toLowerCase()
        .includes(keyword.trim().toLowerCase());

      return statusMatch && keywordMatch;
    });
  }, [surveyData, status, keyword]);

  // 페이지 데이터
  const startIndex = (currentPage - 1) * itemPerPage;

  const currentData = filteredData.slice(startIndex, startIndex + itemPerPage);

  // 검색시 페이지 초기화
  const handleStatusChange = (value) => {
    setStatus(value);
    setCurrentPage(1);
  };

  const handleKeywordChange = (value) => {
    setKeyword(value);
    setCurrentPage(1);
  };

  // 삭제 버튼
  const handleDelete = () => {
    const filtered = surveyData.filter(
      (item) => !selectedIds.includes(item.id),
    );

    setSurveyData(filtered);
    setSelectedIds([]);
  };

  const toggleEditMode = () => {
    setIsEditMode((prev) => !prev);

    if (isEditMode) {
      setSelectedIds([]);
    }
  };

  return (
    <div className={styles.content}>
      {/* 상단 영역 */}
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.searchBoxs}>
        {/* 왼쪽: 삭제 버튼 */}
        <div className={styles.leftArea}>
          {isEditMode ? (
            <>
              <button
                className={`${styles.btn} ${styles.btnSecondary}`}
                onClick={toggleEditMode}
              >
                취소
              </button>

              <button
                className={`${styles.btn} ${styles.btnDanger}`}
                onClick={handleDelete}
              >
                삭제
              </button>
            </>
          ) : (
            <button
              className={`${styles.btn} ${styles.btnDanger}`}
              onClick={toggleEditMode}
            >
              삭제
            </button>
          )}
        </div>

        {/* 오른쪽: 검색 */}
        <div className={styles.rightArea}>
          {/* 검색 */}
          <SearchBox
            status={status}
            keyword={keyword}
            onStatusChange={handleStatusChange}
            onKeywordChange={handleKeywordChange}
          />
        </div>
      </div>
      {/* 테이블 */}
      <Table columns={tableColumns} data={currentData} />

      {/* 페이지네이션 */}
      <div className={styles.pagination}>
        <Pagination
          totalItems={filteredData.length}
          itemPerPage={itemPerPage}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default SurveyListTemplate;
