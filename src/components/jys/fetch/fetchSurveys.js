import request from "./config";

/**
 * 설문 전체 조회 API
 * GET /surveys
 */
export const fetchSurveys = (surveyType) => {
  const query = surveyType ? `?surveyType=${surveyType}` : "";
  return request(`/surveys${query}`);
};

/**
 * 설문 상세 조회 API
 * GET /surveys/{id}
 */
export const fetchSurveyById = (id) => {
  return request(`/surveys/${id}`);
};

/**
 * 설문 생성 API
 * POST /surveys
 */
export const createSurvey = (data) => {
  return request("/surveys", {
    method: "POST",
    body: JSON.stringify(data), // 객체 → JSON 문자열로 변환
  });
};

/**
 * 설문 수정 API
 * PUT /surveys/{id}
 */
export const updateSurvey = (id, data) => {
  return request(`/surveys/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
};

/**
 * 설문 삭제 API
 * DELETE /surveys/{id}
 */
export const deleteSurvey = (id) => {
  return request(`/surveys/${id}`, {
    method: "DELETE",
  });
};
