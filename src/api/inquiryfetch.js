import { BASE_URL } from "./config";

export const getFaqs = async () => {
  const response = await fetch(`${BASE_URL}/findAllFaq`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const data = await response.json();
  return data;
};

export const getMyInquiries = async () => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/inquiryPage`, {
    headers: { Authorization: token },
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const data = await response.json();
  return data.result?.result ?? [];
};

export const deleteMyInquiry = async (selectedId) => {
  const response = await fetch(`${BASE_URL}/inquiryDeletePage/${selectedId}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const data = await response.json();
  return data.result;
};

export const getAllInquiries = async () => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/inquiryViewPage`, {
    headers: { Authorization: token },
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const data = await response.json();
  return data.result?.result ?? [];
};

export const getInquiryDetail = async (questionBoardId) => {
  const response = await fetch(
    `${BASE_URL}/inquiryViewPage/${questionBoardId}`,
  );
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};

export const getReQuestions = async (questionBoardId) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/requestion/${questionBoardId}`, {
    headers: { Authorization: token },
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};

export const submitReInquiry = async ({ answerId, formData }) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/requestion/${answerId}`, {
    method: "POST",
    body: formData,
    headers: { Authorization: token },
  });
  if (!response.ok) throw new Error("재문의 등록 실패");
  return true;
};

export const getInquiryCategories = async () => {
  const response = await fetch(`${BASE_URL}/manager/prnt-env/200/chld-env`);
  if (!response.ok) throw new Error("카테고리 조회 실패");
  return await response.json();
};

export const createInquiry = async (formData) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/inquiryWrite`, {
    method: "POST",
    headers: { Authorization: token },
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
      headers: { Authorization: token },
      body: formData,
    },
  );
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};

export const toggleFaqDisclosureApi = async (faqId) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/faqDisclosure/${faqId}`, {
    method: "PUT",
    headers: { Authorization: token },
  });
  if (!response.ok) throw new Error("공개여부 변경 실패");
  return await response.json();
};

export const deleteFaqApi = async (faqId) => {
  const response = await fetch(`${BASE_URL}/faqDeletePage/${faqId}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};

export const createFaq = async (formData) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/faqWrite`, {
    method: "POST",
    headers: { Authorization: token },
    body: formData,
  });
  if (!response.ok) throw new Error("FAQ 등록 실패");
  return await response.json();
};

export const addCategoryApi = async (newCategory) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/manager/prnt-env/200/chld-env`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: token },
    body: JSON.stringify(newCategory),
  });
  if (!response.ok) throw new Error("카테고리 추가 실패");
  return await response.json();
};

export const deleteCategoryApi = async (envVarId) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(
    `${BASE_URL}/manager/prnt-env/200/chld-env/${envVarId}`,
    {
      method: "DELETE",
      headers: { Authorization: token },
    },
  );
  if (!response.ok) throw new Error("카테고리 삭제 실패");
  return await response.json();
};

export const getFaqDetail = async (id) => {
  const response = await fetch(`${BASE_URL}/faqPage/${id}`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};

export const updateFaqApi = async ({ id, formData }) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/faqFixPage/${id}`, {
    method: "PUT",
    headers: { Authorization: token },
    body: formData,
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};

export const getAllInquiriesForManager = async () => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/findAllInquiryViewPage`, {
    headers: { Authorization: token },
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};

export const getManagerInquiryDetail = async (questionBoardId) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}/findInquiry/${questionBoardId}`, {
    headers: { Authorization: token },
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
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
        Authorization: token,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData.toString(),
    },
  );
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};
