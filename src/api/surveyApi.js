import request from "./apiClient";

export const fetchSurveys = async (surveyType) => {
  const query = surveyType ? `?surveyType=${surveyType}` : "";
  return await request(`/surveys${query}`);
};

export const fetchSurveyById = async (surveyId) => {
  return await request(`/surveys/${surveyId}`);
};

export const startSurvey = async (surveyId) => {
  return await request(`/surveys/${surveyId}/start`, {
    method: "POST",
    body: JSON.stringify({}),
  });
};

export const createSurvey = async (surveyId, data) => {
  return await request(`/surveys/${surveyId}/submit`, {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const saveSurveyDraft = async (surveyId, data) => {
  return await request(`/surveys/${surveyId}/draft`, {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const cancelSurvey = async (surveyId) => {
  return await request(`/surveys/${surveyId}/cancel`, {
    method: "POST",
  });
};

export const fetchMySurveys = async () => {
  return await request(`/surveys/mypage`);
};
