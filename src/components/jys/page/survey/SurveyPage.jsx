import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import SurveyListTemplate from "./SurveyListTemplate";
import surveyColumns from "../../data/surveyColumns";
import { fetchSurveys } from "../../fetch/fetchSurveys";

// 페이지별 설정값
// URL에 따라 화면 제목, 설명, 설문 타입이 달라짐
const pageConfig = {
  "/survey": {
    title: "진행 중인 설문",
    description: "현재 참여 가능한 설문 목록입니다.",
    surveyType: "DMD",
  },
  "/survey/satisfaction": {
    title: "만족도 조사",
    description: "만족도 조사 목록입니다.",
    surveyType: "STFC",
  },
  "/survey/pre-post": {
    title: "사전 / 사후 설문",
    description: "사전 / 사후 설문 목록입니다.",
    surveyType: "BFAF",
  },
};

const SurveyPage = () => {
  const location = useLocation(); // 현재 URL 정보 가져오기

  // 현재 경로에 맞는 설정값 가져오기
  const config = pageConfig[location.pathname];

  // 화면에 보여줄 설문 데이터 상태
  const [data, setData] = useState([]);

  useEffect(() => {
    // API 호출해서 설문 목록 가져오기
    fetchSurveys(config.surveyType).then((res) => {
      // 설문 목록에 화면용 번호(rowNo) 추가
      const surveyListWithNo = res.surveyList.map((item, index) => ({
        ...item,
        rowNo: index + 1,
      }));

      // 가공된 데이터를 state에 저장
      setData(surveyListWithNo);
    });
  }, [config.surveyType, location.pathname]); // URL이 변경될 때마다 API 호출

  return (
    <SurveyListTemplate
      title={config.title}
      description={config.description}
      columns={surveyColumns}
      data={data}
    />
  );
};

export default SurveyPage;
