export const getFaqs = async () => {
  const response = await fetch("http://localhost:8080/api/findAllFaq");
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const data = await response.json();

  const filtered = (data.result?.result ?? [])
    .filter((item) => item.disclosure !== "비공개")
    .map((item, index) => ({ ...item, rnum: index + 1 }));

  const categories = [
    ...new Map(
      filtered
        .filter((item) => item.envVO?.envVarName)
        .map((item) => [
          item.envVO.envVarName,
          {
            envVarId: item.envVO.envVarName,
            envVarName: item.envVO.envVarName,
          },
        ]),
    ).values(),
  ];

  return { filtered, categories };
};
export const getMyInquiries = async () => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch("http://localhost:8080/api/inquiryPage", {
    headers: { Authorization: token },
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const data = await response.json();
  return data.result?.result ?? [];
};

export const deleteMyInquiry = async (selectedId) => {
  const response = await fetch(
    `http://localhost:8080/api/inquiryDeletePage/${selectedId}`,
    { method: "DELETE" },
  );
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const data = await response.json();
  return data.result;
};
export const getAllInquiries = async () => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch("http://localhost:8080/api/inquiryViewPage", {
    headers: { Authorization: token },
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const data = await response.json();
  return data.result?.result ?? [];
};

//문의 상세 내역 조회
export const getInquiryDetail = async (questionBoardId) => {
  const response = await fetch(
    `http://localhost:8080/api/inquiryViewPage/${questionBoardId}`,
  );
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};

// 재질문 조회
export const getReQuestions = async (questionBoardId) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(
    `http://localhost:8080/api/requestion/${questionBoardId}`,
    {
      headers: { Authorization: token },
    },
  );
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};

// 재질문 등록
export const submitReInquiry = async ({ answerId, formData }) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(
    `http://localhost:8080/api/requestion/${answerId}`,
    {
      method: "POST",
      body: formData,
      headers: { Authorization: token },
    },
  );
  if (!response.ok) throw new Error("재문의 등록 실패");
  return true;
};
// 문의 분야 조회
export const getInquiryCategories = async () => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(
    "http://localhost:8080/api/manager/prnt-env/200/chld-env",
    {
      headers: { Authorization: token },
    },
  );
  if (!response.ok) throw new Error("카테고리 조회 실패");
  return await response.json();
};

// 문의사항 등록
export const createInquiry = async (formData) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch("http://localhost:8080/api/inquiryWrite", {
    method: "POST",
    headers: { Authorization: token },
    body: formData,
  });
  if (!response.ok) throw new Error("문의 등록 실패");
  return await response.json();
};
// 문의사항 수정
export const updateInquiryDetail = async ({ questionBoardId, formData }) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(
    `http://localhost:8080/api/inquiryfixPage/${questionBoardId}`,
    {
      method: "PUT",
      headers: {
        Authorization: token,
      },
      body: formData,
    },
  );
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};
