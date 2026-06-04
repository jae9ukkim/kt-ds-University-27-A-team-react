import { useMemo, useState } from "react";
import styles from "../../../components/member/survey/MemberSurveyList.module.css";
import MemberSearchBox from "../../../components/member/survey/MemberSearchBox";
import Table from "@common/table/Table";
import Pagination from "@common/pagination/Pagination";

const isActiveSurveyToday = (item) => {
  const today = new Date();

  const begin = item.beginDate ? new Date(item.beginDate) : null;
  const end = item.endDate ? new Date(item.endDate) : null;

  // 날짜가 없으면 제외
  if (!begin || !end) return false;

  // 시간 제거 (날짜 기준 비교)
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const b = new Date(begin.getFullYear(), begin.getMonth(), begin.getDate());
  const e = new Date(end.getFullYear(), end.getMonth(), end.getDate());

  return b <= t && t <= e;
};

const MemberSurveyList = ({ title, description, data = [], columns = [] }) => {
  const [status, setStatus] = useState("all");
  const [keyword, setKeyword] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemPerPage = 10;

  const filteredData = useMemo(() => {
    return (data || []).filter((item) => {
      const statusMatch = status === "all" || item.displayStatus === status;

      const title = item.title || "";
      const keywordMatch = title.toLowerCase().includes(keyword.toLowerCase());

      const dateMatch = isActiveSurveyToday(item); // 추가 - 오늘 날짜에 해당하는 설문만 필터링

      return statusMatch && keywordMatch && dateMatch;
    });
  }, [data, status, keyword]);

  const startIndex = (currentPage - 1) * itemPerPage;
  const currentData = filteredData
    .slice(startIndex, startIndex + itemPerPage)
    .map((item, index) => ({
      ...item,
      rowNo: startIndex + index + 1,
    }));

  // 검색시 페이지 초기화
  const handleSearch = () => {
    setKeyword(searchKeyword);
    setCurrentPage(1);
  };

  const handleStatusChange = (value) => {
    setStatus(value);
    setCurrentPage(1);
  };

  return (
    <div className={styles.content}>
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
      </div>

      <MemberSearchBox
        status={status}
        searchKeyword={searchKeyword}
        onStatusChange={handleStatusChange}
        onSearchKeywordChange={setSearchKeyword}
        onSearch={handleSearch}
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
