import { useState } from "react";
import Pagination from "../../../common/pagination/Pagination";
import Table from "../../../common/table/Table";
import surveyListData from "../../../jys/data/surveyListData";
import styles from "./SurveyMainPage.module.css";
import Card from "../../../common/card/Card";

// 설문 메인 페이지
const SurveyMainPage = () => {
  // 이 페이지에서 쓸 제목들을 정의합니다.
  const surveyHeaders = ["번호", "설문 제목", "상태", "설문 기간"];
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 10; // 한 페이지에 10개씩 보여줌

  return (
    <div className={styles.mainPage}>
      <h1 className={styles.title}>진행 중인 설문</h1>

      <Table headers={surveyHeaders} surveys={surveyListData} />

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
