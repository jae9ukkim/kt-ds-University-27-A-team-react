import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchSurveys } from "@api/SurveysMemberfetch";
import surveyColumns, { getDisplayStatus } from "../data/surveyColumns";
import SurveyListTemplate from "./SurveyListTemplate";

const AllSurveyPage = () => {
  const navigate = useNavigate();
  const [combinedData, setCombinedData] = useState([]);

  // 에러 공통 처리 함수
  const handleError = (error) => {
    console.error("설문 목록 조회 실패", error);
    if (error.status === 401) {
      localStorage.removeItem("accessToken");
      navigate("/login");
    }
  };

  useEffect(() => {
    // 3개의 API를 동시에 호출
    Promise.all([
      fetchSurveys("DMD"),
      fetchSurveys("STFC"),
      fetchSurveys("BFAF"),
    ])
      .then(([dmdRes, stfcRes, bfafRes]) => {
        // 각각의 리스트 안전하게 추출 (없으면 빈 배열)
        const dmdList = dmdRes?.surveyList ?? [];
        const stfcList = stfcRes?.surveyList ?? [];
        const bfafList = bfafRes?.surveyList ?? [];

        const rawCombinedList = [...dmdList, ...stfcList, ...bfafList];

        // 2. 최종 필터링된 전체 리스트를 기준으로 rowNo와 displayStatus 재정렬
        const finalizedData = rawCombinedList.map((item, index) => ({
          ...item,
          rowNo: index + 1, // 통합된 전체 목록 기준의 번호
          displayStatus: getDisplayStatus(item),
        }));
        console.log("최종 통합된 설문 목록:", finalizedData);

        setCombinedData(
          finalizedData.filter(
            (item) =>
              item.displayStatus === "NOT_STARTED" ||
              item.displayStatus === "IN_PROGRESS",
          ),
        );
      })
      .catch(handleError);
  }, [navigate]);

  return (
    <SurveyListTemplate
      title="미제출 설문 목록"
      description="작성 중이거나 제출하지 않은 모든 설문 목록입니다."
      columns={surveyColumns}
      data={combinedData}
    />
  );
};

export default AllSurveyPage;
