import { useMemo, useState } from "react";
import Pagination from "../../../common/pagination/Pagination";
import Table from "../../../common/table/Table";
import SearchBox from "../../../jys/page/searchBox/SearchBox";
import styles from "./MemberSurveyList.module.css";

const MemberSurveyList = ({ title, description, data = [], columns = [] }) => {
  const [status, setStatus] = useState("all");
  const [keyword, setKeyword] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemPerPage = 10;

  const filteredData = useMemo(() => {
    return (data || []).filter((item) => {
      const statusMatch = status === "all" || item.status === status;

      const title = item.title || "";
      const keywordMatch = title.toLowerCase().includes(keyword.toLowerCase());

      return statusMatch && keywordMatch;
    });
  }, [data, status, keyword]);

  const startIndex = (currentPage - 1) * itemPerPage;

  const currentData = filteredData.slice(startIndex, startIndex + itemPerPage);

  return (
    <div className={styles.content}>
      <div className={styles.pageHeader}>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      <SearchBox
        status={status}
        keyword={keyword}
        onStatusChange={(v) => {
          setStatus(v);
          setCurrentPage(1);
        }}
        onKeywordChange={(v) => {
          setKeyword(v);
          setCurrentPage(1);
        }}
      />

      <Table columns={columns} data={currentData} />

      <Pagination
        totalItems={filteredData.length}
        itemPerPage={itemPerPage}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default MemberSurveyList;
