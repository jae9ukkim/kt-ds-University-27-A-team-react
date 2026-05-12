import { useState } from "react";
import Pagination from "../../../common/pagination/Pagination";
import Table from "../../../common/table/Table";
import surveyListData from "../../../jys/data/surveyListData";
import styles from "./SurveyMainPage.module.css";
import Card from "../../../common/card/Card";
import { Link } from "react-router-dom";

// 상태 스타일 함수
const getStatusClass = (status) => {
  switch (status) {
    case "응답 중":
      return styles.progress;

    case "미응답":
      return styles.wait;

    case "제출 완료":
      return styles.complete;

    default:
      return styles.expired;
  }
};

// 컬럼 정의
const columns = [
  {
    header: "번호",
    key: "id",
  },

  {
    header: "설문 제목",
    key: "title",

    render: (item) => (
      <Link to={`/survey/${item.id}`} className={styles.titleLink}>
        {item.title}
      </Link>
    ),
  },

  {
    header: "상태",
    key: "status",

    render: (item) => (
      <span className={`${styles.status} ${getStatusClass(item.status)}`}>
        {item.status}
      </span>
    ),
  },

  {
    header: "설문 기간",
    key: "period",

    render: (item) => `${item.startDate} ~ ${item.endDate}`,
  },
];

// 설문 메인 페이지
const SurveyMainPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 10; // 한 페이지에 10개씩 보여줌

  return (
    <div className={styles.mainPage}>
      <h1 className={styles.title}>진행 중인 설문</h1>

      <Table columns={columns} data={surveyListData} />

      <h1 className={styles.title}>진행 중인 설문 (카드 버전)</h1>
      {/* 카드들을 정렬해주기 위한 컨테이너 */}
      <div className={styles.cardGrid}>
        {surveyListData.map((item) => (
          <Card key={item.id} survey={item} />
        ))}
      </div>

      {/* 공통 페이지네이션 호출 */}
      <Pagination
        totalItems={surveyListData.length} // 데이터 총 개수
        itemPerPage={itemPerPage} // 한 페이지당 개수
        currentPage={currentPage} // 현재 페이지
        onPageChange={setCurrentPage} // 페이지 클릭 시 실행할 함수
      />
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
