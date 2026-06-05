const BASE_URL = "http://localhost:8080/api";

const blobRequest = async (endpoint, options = {}) => {
  // 실제 요청 URL 만들기 (BASE_URL + endpoint)
  const localhost = `${BASE_URL}${endpoint}`;

  // 토큰 가져오기 (인증이 필요한 경우)
  const token = localStorage.getItem("accessToken");

  try {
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

    const contentDisposition = response.headers.get("Content-Disposition");
    let fileName = "excel_download.xlsx"; // 헤더가 없을 때를 대비한 기본 파일명

    if (contentDisposition && contentDisposition.includes("filename=")) {
      // 정규식을 이용해 filename="파일명" 부분 추출
      const filenameMatch = contentDisposition.match(/filename="?([^"]+)"?/);
      if (filenameMatch && filenameMatch[1]) {
        // 자바에서 URLEncoder로 인코딩해서 보냈으므로 다시 디코딩
        fileName = decodeURIComponent(filenameMatch[1]);
      }
    }

    // 응답 데이터를 blob으로 변환
    const data = await response.blob();

    // HTTP 상태가 실패인 경우 (예: 404, 500 등)
    if (!response.ok) {
      throw {
        status: response.status, // 상태 코드
        message: data?.message || "API 요청 실패", // 서버 메시지 or 기본 메시지
        data, // 서버에서 준 전체 데이터
      };
    }

    // 정상 응답이면 데이터 반환
    return { fileName, data };
  } catch (e) {
    console.error("엑셀 다운로드 실패:", e);
    alert("엑셀 다운로드 중 오류가 발생했습니다.");
  }
};

export default blobRequest;
