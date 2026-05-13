import { useState } from "react";
import Pagination from "../../../common/pagination/Pagination";
import Table from "../../../common/table/Table";
import SearchBox from "../searchBox/SearchBox ";
import styles from "./SurveyListTemplate.module.css";

// 설문 공통 컴포넌트
const SurveyListTemplate = ({ title, description, columns, data }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 10; // 한 페이지에 10개씩 보여줌

  // 현재 페이지 데이터 계산
  const startIndex = (currentPage - 1) * itemPerPage;
  const currentData = data.slice(startIndex, startIndex + itemPerPage);

  return (
    <div className={styles.content}>
      {/* 상단 영역 */}
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
      </div>

      {/* 검색 */}
      <SearchBox />

      {/* 테이블 */}
      <Table columns={columns} data={currentData} />

      {/* 페이지네이션 */}
      <div className={styles.pagination}>
        <Pagination
          totalItems={data.length}
          itemPerPage={itemPerPage}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default SurveyListTemplate;
