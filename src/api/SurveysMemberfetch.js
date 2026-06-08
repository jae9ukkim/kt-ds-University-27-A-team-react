import request from "./config";

/**
 * 설문 전체 조회 API
 * GET /surveys
 */
export const fetchSurveys = async (surveyType) => {
  const query = surveyType ? `?surveyType=${surveyType}` : "";
  return await request(`/surveys${query}`);
};

/**
 * 설문 디테일 조회 API
 * GET /surveys/{surveyId}
 */
export const fetchSurveyById = async (surveyId) => {
  return await request(`/surveys/${surveyId}`);
};

/**
 * 설문 시작 API
//  * POST /surveys/${surveyId}/start
 */
export const startSurvey = async (surveyId) => {
  return await request(`/surveys/${surveyId}/start`, {
    method: "POST",
    body: JSON.stringify({}),
  });
};

/**
 * 설문 제출 API
 * POST /surveys/${surveyId}/submit
 */
export const createSurvey = async (surveyId, data) => {
  return await request(`/surveys/${surveyId}/submit`, {
    method: "POST",
    body: JSON.stringify(data),
  });
};

/**
 * 설문 임시 저장 API
 * POST /surveys/${surveyId}/draft
 */
export const saveSurveyDraft = async (surveyId, data) => {
  return await request(`/surveys/${surveyId}/draft`, {
    method: "POST",
    body: JSON.stringify(data),
  });
};

/**
 * 설문 취소 API
 * POST surveys/${surveyId}/cancel
 */
export const cancelSurvey = async (surveyId) => {
  return await request(`/surveys/${surveyId}/cancel`, {
    method: "POST",
  });
};

/**
 * 설문 마이페이지 API
 * GET surveys/mypage
 */
export const fetchMySurveys = async () => {
  return await request(`/surveys/mypage`);
};


/**
 * 
 */
export const fetchMyOwnSurveys = async () => {
  return await request(``);
}