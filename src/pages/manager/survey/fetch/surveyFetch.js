export const registSurvey = async (surveyInfo, surveyFields) => {
  const accessToken = localStorage.getItem("accessToken");
  try {
    const registData = { ...surveyInfo, fields: surveyFields, srvyType: "DMD" };
    const registResult = await fetch(
      `http://localhost:8080/api/surveys/admin/regist`,
      {
        method: "POST",
        headers: {
          Authorization: accessToken,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registData),
      },
    );

    const jsonResult = await registResult.json();
    return jsonResult;
  } catch (e) {
    return {
      result: {
        surveys: null,
        pagination: {},
      },
      error: "서비스가 잠시 중단되었습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};

export const updateSurvey = async (userInfo, surveyInfo, surveyFields) => {
  const accessToken = localStorage.getItem("accessToken");
  try {
    const updateData = { ...surveyInfo, fields: surveyFields };

    const updateResult = await fetch(
      `http://localhost:8080/api/surveys/admin`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: accessToken,
        },
        body: JSON.stringify(updateData),
      },
    );

    const jsonResult = await updateResult.json();
    return jsonResult;
  } catch (e) {
    return {
      result: {
        surveys: null,
        pagination: {},
      },
      error: "서비스가 잠시 중단되었습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};

export const fetchSurveyAnswerStat = async (surveyType, surveyId) => {
  const accessToken = localStorage.getItem("accessToken");
  const typeMap = {
    demand: "DMD",
    satisfaction: "STFC",
    "pre-post": "BFAF",
  };

  const sType = typeMap[surveyType] || "";

  try {
    const fetchResult = await fetch(
      `http://localhost:8080/api/surveys/admin/answer/${surveyId}?surveyType=${sType}`,
      { method: "GET", headers: { Authorization: accessToken } },
    );
    const jsonResult = await fetchResult.json();
    return jsonResult;
  } catch (e) {
    return {
      result: {},
      error: "서비스가 잠시 중단되었습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};
const BASE_URL = "http://localhost:8080";
const token = localStorage.getItem("accessToken");

const apiFetch = async (url, options = {}) => {
  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers: {
      Authorization: token,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) throw new Error("API 호출 실패");
  return response.json();
};

// 설문 참여자 목록 조회
export const getSurveyParticipants = (surveyId) =>
  apiFetch(`/api/surveys/admin/${encodeURIComponent(surveyId)}/participant`, {
    method: "GET",
  });
