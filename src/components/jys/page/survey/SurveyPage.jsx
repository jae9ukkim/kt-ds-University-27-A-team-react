import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import SurveyListTemplate from "./SurveyListTemplate";
import surveyColumns, { getDisplayStatus } from "../../data/surveyColumns";
import { fetchSurveys } from "../../fetch/fetchSurveys";

// 페이지별 설정값
// URL에 따라 화면 제목, 설명, 설문 타입이 달라짐
const pageConfig = {
  "/survey": {
    title: "수요 조사 설문",
    description: "수요 조사 설문 목록입니다.",
    surveyType: "DMD",
  },
  "/survey/type/satisfaction": {
    title: "만족도 조사",
    description: "만족도 조사 목록입니다.",
    surveyType: "STFC",
  },
  "/survey/type/pre-post": {
    title: "사전 / 사후 설문",
    description: "사전 / 사후 설문 목록입니다.",
    surveyType: "BFAF",
  },
};

const SurveyPage = () => {
  const location = useLocation(); // 현재 URL 정보 가져오기
  const navigate = useNavigate(); // 페이지 이동 함수

  // 현재 URL 기준 설정 가져오기
  const config = pageConfig[location.pathname];

  console.log("현재 URL:", location.pathname);
  console.log("설정값:", config);

  // 화면에 보여줄 설문 데이터 상태
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!config?.surveyType) return;

    // API 호출해서 설문 목록 가져오기
    fetchSurveys(config.surveyType)
      .then((res) => {
        const surveyList = res?.surveyList ?? [];

        // 설문 목록에 화면용 번호(rowNo) 추가
        setData(
          surveyList.map((item, index) => ({
            ...item,
            rowNo: index + 1,
            displayStatus: getDisplayStatus(item), // 상태 계산해서 추가
          })),
        );
      })
      .catch((error) => {
        console.error("설문 목록 조회 실패", error);

        // 토큰 만료 시 로그인 이동
        if (error.status === 401) {
          localStorage.removeItem("accessToken");
          navigate("/login");
        }
      });
  }, [location.pathname, config?.surveyType, navigate]); // URL이 변경될 때마다 API 호출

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
