import { useState } from "react";
import Pagination from "../../../common/pagination/Pagination";
import Table from "../../../common/table/Table";
import surveyListData from "../../data/surveyListData";
import { Link } from "react-router-dom";
import styles from "./SurveyMainPage.module.css";
import SurveySidebar from "../../../../layout/memberSurveyLayout/surveyNavLayout/SurveySidebar";

// 상태 스타일 함수
const getStatusClass = (status) => {
  switch (status) {
    case "응답 중":
      return "progress";

    case "미응답":
      return "wait";

    case "제출 완료":
      return "complete";

    default:
      return "expired";
  }
};

// 컬럼 정의
const columns = [
  {
    header: "번호",
    key: "id",
    width: "80px",
    align: "center",
  },

  {
    header: "설문 제목",
    key: "title",
    align: "left",

    render: (item, tableStyles) => (
      <Link to={`/survey/${item.id}`} className={tableStyles.titleLink}>
        {item.title}
      </Link>
    ),
  },

  {
    header: "상태",
    key: "status",
    width: "120px",
    align: "center",

    render: (item, tableStyles) => (
      <span
        className={`
          ${tableStyles.status}
          ${tableStyles[getStatusClass(item.status)]}
        `}
      >
        {item.status}
      </span>
    ),
  },

  {
    header: "설문 기간",
    key: "period",
    width: "240px",
    align: "center",

    render: (item) => `${item.startDate} ~ ${item.endDate}`,
  },
];

// 설문 메인 페이지
const SurveyMainPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 10; // 한 페이지에 10개씩 보여줌

  return (
    <div className={styles.mainLayout}>
      {/* 왼쪽 사이드바 */}
      <SurveySidebar />

      {/* 오른쪽 컨텐츠 */}
      <div className={styles.content}>
        {/* 상단 영역 */}
        <div className={styles.pageHeader}>
          <h1 className={styles.title}>진행 중인 설문</h1>

          <p className={styles.description}>
            현재 참여 가능한 설문 목록입니다.
          </p>
        </div>

        {/* 검색 영역 */}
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

        {/* 테이블 */}
        <Table columns={columns} data={surveyListData} />
        {/* 페이지네이션 */}
        <div className={styles.pagination}>
          <Pagination
            totalItems={surveyListData.length}
            itemPerPage={itemPerPage}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </div>
  );
};

export default SurveyMainPage;

{
  /*
{
  header: "관리",
  key: "action",

  render: (item) => (
    <button onClick={() => console.log(item.id)}>
      삭제
    </button>
  ),
}  
=> 이런 식으로 값 가져오면 되고 
=> 나중에 다른 페이지에서 수정하더라도 값 전달이름도 컴포넌트 페이지도 달라서 적용하는데 문제없음

{
  id: 1,
  title: "사전 설문조사",
  status: "응답 중",
  startDate: "2026-05-01",
  endDate: "2026-05-20",
  creator: "홍길동"   // 추가됨
} => 이렇게 이름 추가 될 경우

{
  header: "작성자",
  key: "creator",
}
=> 키값으로 이름 가져오면 가능
*/
}
