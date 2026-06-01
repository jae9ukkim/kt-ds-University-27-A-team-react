import { useMemo } from "react";
import Pagination from "../../../../components/common/pagination/Pagination";
import Table from "../../../../components/common/table/Table";
import styles from "./SurveyListTemplate.module.css";
import SearchBox from "../searchBox/SearchBox";
import { useDispatch, useSelector } from "react-redux";
import {
  setStatus,
  setSearchKeyword,
  runSearch,
  setCurrentPage,
} from "../../../../store/slices/surveyListSlice";

// 설문 공통 컴포넌트
const SurveyListTemplate = ({ title, description, columns, data }) => {
  const { status, keyword, searchKeyword, currentPage, itemPerPage } =
    useSelector((state) => state.surveyList);
  const dispatch = useDispatch();

  // 전체 redux state 확인
  const state = useSelector((state) => state);
  console.log("redux state =", state);
  console.log(data[0]);

  // 필터링
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const statusMatch = status === "all" || item.displayStatus === status;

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

  return (
    <div className={styles.content}>
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
      </div>

      <SearchBox
        status={status}
        searchKeyword={searchKeyword}
        onStatusChange={(value) => dispatch(setStatus(value))}
        onSearchKeywordChange={(value) => dispatch(setSearchKeyword(value))}
        onSearch={() => dispatch(runSearch())}
      />

      <Table columns={columns} data={currentData} />

      <div className={styles.pagination}>
        <Pagination
          totalItems={filteredData.length}
          itemPerPage={itemPerPage}
          currentPage={currentPage}
          onPageChange={(page) => dispatch(setCurrentPage(page))}
        />
      </div>
    </div>
  );
};

export default SurveyListTemplate;
