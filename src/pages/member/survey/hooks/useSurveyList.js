import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { fetchSurveys } from "../../../../services/surveyApi";
import { getDisplayStatus } from "../data/surveyColumns";

// 페이지별 설정값
const PAGE_CONFIG = {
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

/**
 * 회원 설문 목록 조회 및 상태 관리 Hook
 * @returns {Object} { config, data, isLoading, error }
 */
export const useSurveyList = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // 현재 URL 기준 설정 가져오기
  const config = PAGE_CONFIG[location.pathname];

  useEffect(() => {
    if (!config?.surveyType) return;

    const fetchData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetchSurveys(config.surveyType);
        const surveyList = res?.surveyList ?? [];

        // 설문 목록에 화면용 번호(rowNo) 추가
        const processedData = surveyList.map((item, index) => ({
          ...item,
          rowNo: index + 1,
          displayStatus: getDisplayStatus(item),
        }));

        setData(processedData);
      } catch (err) {
        console.error("설문 목록 조회 실패:", err);
        setError(err.message || "설문 목록을 조회할 수 없습니다.");

        // 토큰 만료 시 로그인 이동
        if (err.status === 401) {
          localStorage.removeItem("accessToken");
          navigate("/login");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [location.pathname, config?.surveyType, navigate]);

  return {
    config,
    data,
    isLoading,
    error,
  };
};
