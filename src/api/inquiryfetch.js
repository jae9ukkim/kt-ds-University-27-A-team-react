import request, { BASE_URL } from "./config";

export const getFaqs = async ({ pageNo = 1, envVarId = "" } = {}) => {
  const params = new URLSearchParams();
  params.append("pageNo", pageNo - 1);
  if (envVarId) params.append("envVarId", envVarId);
  return await request(`/findAllFaq?${params.toString()}`);
};
export const getMyInquiries = async (pageNo = 1) => {
  const data = await request(`/inquiryPage?pageNo=${pageNo - 1}`);
  return {
    result: data.result?.result ?? [],
    count: data.result?.count ?? 0,
  };
};

export const deleteMyInquiry = async (selectedId) => {
  const data = await request(`/inquiryDeletePage/${selectedId}`, {
    method: "DELETE",
  });
  return data.result;
};

export const getAllInquiries = async (pageNo = 1) => {
  const data = await request(`/inquiryViewPage?pageNo=${pageNo - 1}`);
  return {
    result: data.result?.result ?? [],
    count: data.result?.count ?? 0,
  };
};

export const getInquiryDetail = async (questionBoardId) => {
  return await request(`/inquiryViewPage/${questionBoardId}`);
};

export const getReQuestions = async (questionBoardId) => {
  return await request(`/requestion/${questionBoardId}`);
};

export const submitReInquiry = async ({ answerId, formData }) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/requestion/${answerId}`, {
    method: "POST",
    body: formData,
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error("재문의 등록 실패");
  return true;
};

export const getInquiryCategories = async () => {
  return await request("/manager/prnt-env/200/chld-env");
};

export const createInquiry = async (formData) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/inquiryWrite`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  if (!response.ok) throw new Error("문의 등록 실패");
  return await response.json();
};

export const updateInquiryDetail = async ({ questionBoardId, formData }) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(
    `${BASE_URL}/inquiryfixPage/${questionBoardId}`,
    {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    },
  );
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};

export const toggleFaqDisclosureApi = async (faqId) => {
  return await request(`/faqDisclosure/${faqId}`, { method: "PUT" });
};

export const deleteFaqApi = async (faqId) => {
  return await request(`/faqDeletePage/${faqId}`, { method: "DELETE" });
};

export const createFaq = async (formData) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/faqWrite`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  if (!response.ok) throw new Error("FAQ 등록 실패");
  return await response.json();
};

export const addCategoryApi = async (newCategory) => {
  return await request("/manager/prnt-env/200/chld-env", {
    method: "POST",
    body: JSON.stringify(newCategory),
  });
};

export const deleteCategoryApi = async (envVarId) => {
  return await request(`/manager/prnt-env/200/chld-env/${envVarId}`, {
    method: "DELETE",
  });
};

export const getFaqDetail = async (id) => {
  return await request(`/faqPage/${id}`);
};

export const updateFaqApi = async ({ id, formData }) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/faqFixPage/${id}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};
export const getAllInquiriesForManager = async ({
  pageNo = 1,
  status = "",
  envVarId = "",
  title = "",
  memberName = "",
} = {}) => {
  const params = new URLSearchParams();
  params.append("pageNo", pageNo - 1); // 0-base
  if (status) params.append("status", status);
  if (envVarId) params.append("envVarId", envVarId);
  if (title) params.append("title", title);
  if (memberName) params.append("memberName", memberName);

  return await request(`/findAllInquiryViewPage?${params.toString()}`);
};

export const getManagerInquiryDetail = async (questionBoardId) => {
  return await request(`/findInquiry/${questionBoardId}`);
};

export const submitAnswerApi = async ({ questionBoardId, answerContent }) => {
  const token = localStorage.getItem("accessToken");
  const formData = new URLSearchParams();
  formData.append("answerContent", answerContent);
  const response = await fetch(
    `${BASE_URL}/inquiryAnswerWrite/${questionBoardId}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData.toString(),
    },
  );
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};

export const downloadFile = async (filesGroupId, fileNum, displayName) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(
    `http://localhost:8080/file/${filesGroupId}/${fileNum}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  if (!response.ok) throw new Error("다운로드 실패");

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = displayName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};
