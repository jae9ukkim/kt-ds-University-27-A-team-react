export const fetchSurveyList = async (surveyType, pageNo = 0) => {
  const accessToken = localStorage.getItem("accessToken");
  const typeMap = {
    demand: "DMD",
    satisfaction: "STFC",
    "pre-post": "BFAF",
  };

  const sType = typeMap[surveyType] || "";

  try {
    const fetchResult = await fetch(
      `http://localhost:8080/api/surveys/admin/list?surveyType=${sType}&pageNo=${pageNo}`,
      {
        method: "GET",
        headers: {
          Authorization: accessToken,
        },
      },
    );
    const jsonResult = await fetchResult.json();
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

export const fetchSurveyDetail = async (surveyType, surveyId) => {
  const accessToken = localStorage.getItem("accessToken");
  const typeMap = {
    demand: "DMD",
    satisfaction: "STFC",
    "pre-post": "BFAF",
  };

  const sType = typeMap[surveyType] || "";

  try {
    const fetchResult = await fetch(
      `http://localhost:8080/api/surveys/admin/${surveyId}?surveyType=${sType}`,
      {
        method: "GET",
        headers: {
          Authorization: accessToken,
        },
      },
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

export const fetchDeleteSurvey = async (surveyType, surveyId) => {
  const accessToken = localStorage.getItem("accessToken");
  const typeMap = {
    demand: "DMD",
    satisfaction: "STFC",
    "pre-post": "BFAF",
  };

  const sType = typeMap[surveyType] || "";

  try {
    const fetchResult = await fetch(
      `http://localhost:8080/api/surveys/admin/${surveyId}?surveyType=${sType}`,
      { method: "DELETE", headers: { Authorization: accessToken } },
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

export const fetchUpdateSurveyState = async (surveyType, surveyId, state) => {
  const accessToken = localStorage.getItem("accessToken");
  const typeMap = {
    demand: "DMD",
    satisfaction: "STFC",
    "pre-post": "BFAF",
  };

  const sType = typeMap[surveyType] || "";

  try {
    const fetchResult = await fetch(
      `http://localhost:8080/api/surveys/admin/${surveyId}/state`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: accessToken,
        },
        body: JSON.stringify({ surveyType: sType, state }),
      },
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
