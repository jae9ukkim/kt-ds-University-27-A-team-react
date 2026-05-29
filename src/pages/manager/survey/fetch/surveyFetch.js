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
