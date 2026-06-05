// API의 기본 주소 (서버 공통 URL)
export const BASE_URL = "http://localhost:8080/api";

/**
 * 공통 request 함수
 * - fetch를 한 번 감싸서(API 공통 처리)
 * - 모든 API 요청이 이 함수를 통해 실행됨
 *
 * @param {string} endpoint - /articles, /login 같은 API 경로
 * @param {object} options - fetch 옵션 (method, body 등)
 */
const request = async (endpoint, options = {}) => {
  // 실제 요청 URL 만들기 (BASE_URL + endpoint)
  const localhost = `${BASE_URL}${endpoint}`;

  // 토큰 가져오기 (인증이 필요한 경우)
  const token = localStorage.getItem("accessToken");
  console.log("토큰 확인", token);

  // fetch 실행
  const response = await fetch(localhost, {
    // 기본 헤더 설정 (JSON 사용 기준)
    headers: {
      "Content-Type": "application/json",

      // JWT 인증 헤더
      Authorization: token ? `Bearer ${token}` : "",
      ...options.headers,
    },
    ...options,
  });

  // 응답 데이터를 JSON으로 변환
  // (실패할 수도 있어서 catch 처리)
  const data = await response.json().catch(() => null);

  // HTTP 상태가 실패인 경우 (예: 404, 500 등)
  if (!response.ok) {
    throw {
      status: response.status, // 상태 코드
      message: data?.message || "API 요청 실패", // 서버 메시지 or 기본 메시지
      data, // 서버에서 준 전체 데이터
    };
  }

  // 정상 응답이면 데이터 반환
  return data;
};

export default request;
