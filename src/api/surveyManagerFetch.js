import request from "./config.js";

export const registSurvey = async (surveyInfo, surveyFields) => {
  const registData = { ...surveyInfo, fields: surveyFields, srvyType: "DMD" };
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
  const typeMap = { demand: "DMD", satisfaction: "STFC", "pre-post": "BFAF" };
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

export const surveyListExcelDownload = async (surveyType) => {
  console.log("ExcelDown");
  const typeMap = { demand: "DMD", satisfaction: "STFC", "pre-post": "BFAF" };
  const sType = typeMap[surveyType] || "";

  try {
    const accessToken = localStorage.getItem("accessToken");
    const response = await fetch(
      `http://localhost:8080/api/surveys/admin/exceldown?surveyType=${sType}`,
      {
        method: "GET",
        headers: { Authorization: accessToken ? `Bearer ${accessToken}` : "" },
      },
    );

    if (!response.ok) {
      alert("엑셀 다운로드에 실패했습니다.");
      return;
    }

    const blob = await response.blob();

    const url = window.URL.createObjectURL(blob);

    const fileDownLink = document.createElement("a");

    fileDownLink.href = url;
    fileDownLink.download = "설문목록.xlsx";

    document.body.appendChild(fileDownLink);
    fileDownLink.click();
    fileDownLink.remove();

    window.URL.revokeObjectURL(url);
  } catch (e) {
    console.error("엑셀 다운로드 실패:", e);
    alert("엑셀 다운로드 중 오류가 발생했습니다.");
  }
};

export const fetchSurveyList = async (surveyType, pageNo = 0) => {
  const typeMap = { demand: "DMD", satisfaction: "STFC", "pre-post": "BFAF" };
  const sType = typeMap[surveyType] || "";
  return await request(
    `/surveys/admin/list?surveyType=${sType}&pageNo=${pageNo}`,
    {
      method: "GET",
    },
  );
};

export const fetchSurveyDetail = async (surveyType, surveyId) => {
  const typeMap = { demand: "DMD", satisfaction: "STFC", "pre-post": "BFAF" };
  const sType = typeMap[surveyType] || "";
  return await request(`/surveys/admin/${surveyId}?surveyType=${sType}`, {
    method: "GET",
  });
};

export const fetchDeleteSurvey = async (surveyType, surveyId) => {
  const typeMap = { demand: "DMD", satisfaction: "STFC", "pre-post": "BFAF" };
  const sType = typeMap[surveyType] || "";
  return await request(`/surveys/admin/${surveyId}?surveyType=${sType}`, {
    method: "DELETE",
  });
};

export const fetchUpdateSurveyState = async (surveyType, surveyId, state) => {
  const typeMap = { demand: "DMD", satisfaction: "STFC", "pre-post": "BFAF" };
  const sType = typeMap[surveyType] || "";
  return await request(`/surveys/admin/${surveyId}/state`, {
    method: "PUT",
    body: JSON.stringify({ surveyType: sType, state }),
  });
};
