import request from "./apiClient";

const BASE_URL = "http://localhost:8080/api";

const buildQueryParams = (params) => {
  const query = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.append(key, value);
    }
  });

  return query.toString();
};

/**
 * FormData를 사용하는 API 요청(파일 업로드 등)
 * Content-Type을 자동으로 설정하기 위해 직접 fetch 사용
 */
const requestFormData = async (endpoint, options = {}) => {
  const url = `${BASE_URL}${endpoint}`;
  const token = localStorage.getItem("accessToken");

  const headers = {
    ...options.headers,
  };

  if (token) {
    headers.Authorization = token.startsWith("Bearer ")
      ? token
      : `Bearer ${token}`;
  }

  const response = await fetch(url, {
    headers,
    ...options,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.message || "API 요청에 실패했습니다.");
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
};

// ==================== Authentication & Account ====================

export const loginMember = async (id, password) => {
  try {
    return await request("/member/login", {
      method: "POST",
      body: JSON.stringify({ id, pwd: password }),
    });
  } catch (error) {
    console.error("로그인 실패:", error);
    throw error;
  }
};

export const signupMember = async (payload) => {
  try {
    return await request("/member/signup", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error("회원가입 실패:", error);
    throw error;
  }
};

export const checkMemberId = async (id) => {
  try {
    return await request("/member/check-id", {
      method: "POST",
      body: JSON.stringify({ id }),
    });
  } catch (error) {
    console.error("아이디 중복 확인 실패:", error);
    throw error;
  }
};

export const checkMemberEmail = async (email) => {
  try {
    return await request("/member/check-email", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
  } catch (error) {
    console.error("이메일 중복 확인 실패:", error);
    throw error;
  }
};

// ==================== Account Management ====================

export const getMemberInfo = async () => {
  try {
    return await request("/member/findMyInfo", {
      method: "GET",
    });
  } catch (error) {
    console.error("회원 정보 조회 실패:", error);
    throw error;
  }
};

export const updateMemberProfile = async (payload) => {
  try {
    return await request("/member/update-profile", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error("프로필 수정 실패:", error);
    throw error;
  }
};

export const verifyPassword = async (password) => {
  try {
    return await request("/member/verify-password", {
      method: "POST",
      body: JSON.stringify({ pwd: password }),
    });
  } catch (error) {
    console.error("비밀번호 검증 실패:", error);
    throw error;
  }
};

export const changeMemberPassword = async (currentPassword, newPassword) => {
  try {
    return await request("/member/change-password", {
      method: "POST",
      body: JSON.stringify({
        currentPassword,
        newPassword,
      }),
    });
  } catch (error) {
    console.error("비밀번호 변경 실패:", error);
    throw error;
  }
};

export const withdrawMember = async (withdrawalReason) => {
  try {
    return await request("/member/withdraw", {
      method: "POST",
      body: JSON.stringify({ delRsn: withdrawalReason }),
    });
  } catch (error) {
    console.error("회원 탈퇴 실패:", error);
    throw error;
  }
};

// ==================== Account Recovery ====================

export const findMemberId = async (company, name, email) => {
  try {
    return await request("/member/find-id", {
      method: "POST",
      body: JSON.stringify({ company, name, email }),
    });
  } catch (error) {
    console.error("아이디 찾기 실패:", error);
    throw error;
  }
};

export const findMemberPassword = async (id, company, name, email) => {
  try {
    return await request("/member/find-password", {
      method: "POST",
      body: JSON.stringify({ id, company, name, email }),
    });
  } catch (error) {
    console.error("비밀번호 찾기 실패:", error);
    throw error;
  }
};

// ==================== Company ====================

export const getCompanyList = async () => {
  try {
    return await request("/company/getcompanyList");
  } catch (error) {
    console.error("회사 목록 조회 실패:", error);
    throw error;
  }
};

// ==================== Category/Environment Variables ====================

export const getCategories = async () => {
  try {
    return await request("/manager/prnt-env/200/chld-env");
  } catch (error) {
    console.error("카테고리 조회 실패:", error);
    throw error;
  }
};

// ==================== Inquiry Management ====================

export const getInquiries = async (
  pageNo,
  listSize,
  searchType,
  searchKeyword,
  state,
) => {
  try {
    const query = buildQueryParams({
      pageNo,
      listSize: listSize ?? 10,
      searchType,
      searchKeyword,
      state,
    });

    return await request(`/inquiryPage?${query}`);
  } catch (error) {
    console.error("문의 목록 조회 실패:", error);
    throw error;
  }
};

export const getInquiryDetail = async (questionBoardId) => {
  try {
    return await request(`/inquiryViewPage/${questionBoardId}`);
  } catch (error) {
    console.error("문의 상세 조회 실패:", error);
    throw error;
  }
};

export const getAllInquiries = async () => {
  try {
    return await request("/inquiryViewPage");
  } catch (error) {
    console.error("전체 문의 목록 조회 실패:", error);
    throw error;
  }
};

export const createInquiry = async (formData) => {
  try {
    return await requestFormData("/inquiryWrite", {
      method: "POST",
      body: formData,
    });
  } catch (error) {
    console.error("문의 등록 실패:", error);
    throw error;
  }
};

export const updateInquiry = async (questionBoardId, formData) => {
  try {
    return await requestFormData(`/inquiryfixPage/${questionBoardId}`, {
      method: "PUT",
      body: formData,
    });
  } catch (error) {
    console.error("문의 수정 실패:", error);
    throw error;
  }
};

export const deleteInquiry = async (questionBoardId) => {
  try {
    return await request(`/inquiryDeletePage/${questionBoardId}`, {
      method: "DELETE",
    });
  } catch (error) {
    console.error("문의 삭제 실패:", error);
    throw error;
  }
};

// ==================== Re-Inquiry (Follow-up Questions) ====================

export const createReInquiry = async (answerId, formData) => {
  try {
    return await requestFormData(`/requestion/${answerId}`, {
      method: "POST",
      body: formData,
    });
  } catch (error) {
    console.error("재질문 등록 실패:", error);
    throw error;
  }
};

export const getReInquiries = async (questionBoardId) => {
  try {
    return await request(`/requestion/${questionBoardId}`);
  } catch (error) {
    console.error("재질문 목록 조회 실패:", error);
    throw error;
  }
};

// ==================== FAQ ====================

export const getAllFaqList = async () => {
  try {
    return await request("/findAllFaq");
  } catch (error) {
    console.error("FAQ 목록 조회 실패:", error);
    throw error;
  }
};
