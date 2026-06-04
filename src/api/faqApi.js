const API_ROOT = "http://localhost:8080/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("accessToken");
  return token ? { Authorization: token } : {};
};

const handleResponse = async (response) => {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || "FAQ API 요청 실패");
  }
  return data;
};

export const fetchFaqs = async () => {
  const response = await fetch(`${API_ROOT}/findAllFaq`);
  return await handleResponse(response);
};

export const fetchFaqCategories = async () => {
  const response = await fetch(`${API_ROOT}/manager/prnt-env/200/chld-env`, {
    headers: getAuthHeaders(),
  });
  const data = await handleResponse(response);
  return data.result?.result ?? [];
};

export const fetchFaqsAndCategories = async () => {
  const [faqResponse, categoryResponse] = await Promise.all([
    fetchFaqs(),
    fetchFaqCategories(),
  ]);

  return {
    faqs: faqResponse.result?.result ?? [],
    categories: categoryResponse,
  };
};

export const toggleFaqDisclosure = async (faqId) => {
  const response = await fetch(`${API_ROOT}/faqDisclosure/${faqId}`, {
    method: "PUT",
    headers: getAuthHeaders(),
  });
  return await handleResponse(response);
};

export const deleteFaq = async (faqId) => {
  const response = await fetch(`${API_ROOT}/faqDeletePage/${faqId}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  return await handleResponse(response);
};

export const addFaqCategory = async (category) => {
  const response = await fetch(`${API_ROOT}/manager/prnt-env/200/chld-env`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify(category),
  });
  return await handleResponse(response);
};

export const createFaq = async ({ envVarId, title, content }) => {
  const body = new FormData();
  body.append("envVarId", envVarId);
  body.append("title", title);
  body.append("content", content);

  const response = await fetch(`${API_ROOT}/faqWrite`, {
    method: "POST",
    headers: getAuthHeaders(),
    body,
  });

  return await handleResponse(response);
};

export const fetchFaqById = async (id) => {
  const response = await fetch(`${API_ROOT}/faqPage/${id}`);
  const data = await handleResponse(response);
  return data.result?.result?.[0] ?? null;
};

export const updateFaq = async (id, { envVarId, title, content }) => {
  const body = new FormData();
  body.append("envVarId", envVarId);
  body.append("title", title);
  body.append("content", content);

  const response = await fetch(`${API_ROOT}/faqFixPage/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body,
  });

  return await handleResponse(response);
};
