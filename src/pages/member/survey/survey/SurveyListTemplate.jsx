import { useMemo, useState } from "react";
import Pagination from "../../../../components/common/pagination/Pagination";
import Table from "../../../../components/common/table/Table";
import styles from "./SurveyListTemplate.module.css";
import SearchBox from "../searchBox/SearchBox";

// 설문 공통 컴포넌트
const SurveyListTemplate = ({ title, description, columns, data }) => {
  // 검색 상태
  const [status, setStatus] = useState("all");
  const [keyword, setKeyword] = useState("");

  // 페이지 상태
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 10; // 한 페이지에 10개씩 보여줌

  // 필터링
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      // 상태 일치 여부 (all이면 전체, 아니면 정확히 일치)
      const statusMatch =
        status === "all" || (item.status ?? "").trim() === status.trim();

      const keywordMatch = (item.title ?? "")
        .trim()
        .toLowerCase()
        .includes(keyword.trim().toLowerCase());

      return statusMatch && keywordMatch;
    });
  }, [data, status, keyword]);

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

  return (
    <div className={styles.content}>
      {/* 상단 영역 */}
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
      </div>

      {/* 검색 */}
      <SearchBox
        status={status}
        keyword={keyword}
        onStatusChange={handleStatusChange}
        onKeywordChange={handleKeywordChange}
      />

      {/* 테이블 */}
      <Table columns={columns} data={currentData} />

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
