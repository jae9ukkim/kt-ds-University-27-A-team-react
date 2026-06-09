import blobRequest from "./blobConfig.js";
import request from "./config.js";

const typeMap = { demand: "DMD", satisfaction: "STFC", "pre-post": "BFAF" };

export const registSurvey = async (surveyType, surveyInfo, surveyFields) => {
  const sType = typeMap[surveyType] || "";
  const registData = { ...surveyInfo, fields: surveyFields, srvyType: sType };
  return await request("/surveys/admin/regist", {
    method: "POST",
    body: JSON.stringify(registData),
  });
};

export const updateSurvey = async (userInfo, surveyInfo, surveyFields) => {
  const updateData = { ...surveyInfo, fields: surveyFields };
  return await request("/surveys/admin", {
    method: "PUT",
    body: JSON.stringify(updateData),
  });
};

export const fetchSurveyAnswerStat = async (surveyType, surveyId) => {
  const sType = typeMap[surveyType] || "";
  return await request(
    `/surveys/admin/answer/${surveyId}?surveyType=${sType}`,
    {
      method: "GET",
    },
  );
};

// 설문 참여자 목록 조회
export const getSurveyParticipants = async (surveyId) => {
  return await request(
    `/surveys/admin/${encodeURIComponent(surveyId)}/participant`,
    {
      method: "GET",
    },
  );
};

export const surveyListExcelDownload = async (surveyType, reason) => {
  const sType = typeMap[surveyType] || "";

  try {
    const { data, fileName } = await blobRequest(
      `/surveys/amdin/exceldown?surveyType=${sType}`,
      {
        method: "PUT",
        body: JSON.stringify({ reason: reason }),
      },
    );

    const url = window.URL.createObjectURL(data);
    const fileDownLink = document.createElement("a");
    fileDownLink.download = fileName;

    fileDownLink.href = url;
    // fileDownLink.download = "설문목록.xlsx";

    document.body.appendChild(fileDownLink);
    fileDownLink.click();
    fileDownLink.remove();

    window.URL.revokeObjectURL(url);
  } catch (e) {
    console.error("엑셀 다운로드 실패:", e);
    alert("엑셀 다운로드 중 오류가 발생했습니다.");
  }
};

export const fetchSurveyList = async (
  surveyType,
  pageNo = 0,
  state,
  searchText,
) => {
  const sType = typeMap[surveyType] || "";
  const queryParams = new URLSearchParams({
    surveyType: sType,
    pageNo: pageNo,
    state: state || "",
    searchText: searchText || "",
  });
  return await request(`/surveys/admin/list?${queryParams.toString()}`, {
    method: "GET",
  });
};

export const fetchSurveyDetail = async (surveyType, surveyId) => {
  const sType = typeMap[surveyType] || "";
  return await request(`/surveys/admin/${surveyId}?surveyType=${sType}`, {
    method: "GET",
  });
};

export const fetchDeleteSurvey = async (surveyType, surveyId) => {
  const sType = typeMap[surveyType] || "";
  return await request(`/surveys/admin/${surveyId}?surveyType=${sType}`, {
    method: "DELETE",
  });
};

export const fetchUpdateSurveyState = async (surveyType, surveyId, state) => {
  const sType = typeMap[surveyType] || "";
  return await request(`/surveys/admin/${surveyId}/state`, {
    method: "PUT",
    body: JSON.stringify({ surveyType: sType, state }),
  });
};

export const fetchReport = async (surveyId) => {
  return await request(`/surveys/admin/report/${surveyId}`, {
    method: "GET",
  });
};


/**
 * 내 설문 가져오기 
 * GET surveys/admin/mySurveys
 */
export const fetchMySurveysManager = async () => {
  return await request(`/surveys/admin/mySurveys`, {
    method: "GET",
  });
}

/**
 * 설문 정보만 가져오?기
 */
export const fetchSurveyOnlyDetail = async (surveyType, surveyId) => {
  const sType = typeMap[surveyType] || "";
  return await request(`/surveys/detailsOnly/${surveyId}?surveyType=${sType}`, {
    method: "GET",
  });
};