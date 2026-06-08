import request from "./config";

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

export const findMemberId = async ({ company, name, email }) => {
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

export const findMemberPassword = async ({ id, company, name, email }) => {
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

// ==================== Email ====================

export const sendEmailAuthCode = async (email, type) => {
  try {
    return await request("/sendmail", {
      method: "POST",
      body: JSON.stringify({ email, type }),
    });
  } catch (error) {
    console.error("이메일 인증번호 전송 실패:", error);
    throw error;
  }
};
