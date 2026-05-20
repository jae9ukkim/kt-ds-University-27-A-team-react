export const fetchSurveyList = async (surveyType, pageNo = 0) => {
  const typeMap = {
    demand: "DMD",
    satisfaction: "STFC",
    "pre-post": "BFAF",
  };

  const sType = typeMap[surveyType] || "";

  try {
    const fetchResult = await fetch(
      `http://localhost:8080/api/survey/admin/list?surveyType=${sType}&pageNo=${pageNo}`,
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
