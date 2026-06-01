export const createStorageKeys = (surveyId) => ({
  ANSWERS: `survey-${surveyId}`,
  STEP: `survey-step-${surveyId}`,
  RESPONSE: `survey-response-${surveyId}`,
  TOKEN: `survey-token-${surveyId}`,
});

export const clearSurveyStorage = (keys) => {
  Object.values(keys).forEach((key) => localStorage.removeItem(key));
};

export const loadJSON = (key, fallback = null) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
};

export const saveJSON = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const saveValue = (key, value) => {
  localStorage.setItem(key, value);
};
