import request from "./apiClient";

const buildQueryParams = (params) => {
  const query = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.append(key, value);
    }
  });

  return query.toString();
};

export const fetchManagerList = async (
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

    return await request(`/managers?${query}`);
  } catch (e) {
    return {
      result: { count: 0, result: [] },
      pagination: {},
      error: "서비스가 잠시 중단되었습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};

export const stateChangeManagers = async (id, stateComment) => {
  return await request(`/managers/stateChange`, {
    method: "POST",
    body: JSON.stringify({ id, stateComment }),
  });
};

export const registManager = async (payload) => {
  return await request(`/manager/regist`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
};

export const fetchManagerDetail = async (id) => {
  return await request(`/managerDetail/${id}`);
};

export const updateManagerInfo = async (
  id,
  managerId,
  managerEmail,
  userName,
) => {
  return await request(`/managerDetail/update/${id}`, {
    method: "POST",
    body: JSON.stringify({
      managerId,
      managerEmail,
      name: userName,
    }),
  });
};

export const resetManagerPassword = async (uuid, modRsn) => {
  return await request(`/manager/passwordReset`, {
    method: "POST",
    body: JSON.stringify({ uuid, modRsn }),
  });
};

export const fetchLoginHistoryList = async (search) => {
  try {
    const query = buildQueryParams({
      role: search.role,
      id: search.userId,
      name: search.userName,
      company: search.company,
      loginDt: search.loginDt,
      blockYn: search.blockYn,
    });

    return await request(`/loginHistory?${query}`);
  } catch (err) {
    console.error(err);
    return {
      result: [],
      error: "서비스가 잠시 중단되었습니다.",
    };
  }
};

export const fetchMemberList = async (pageNo, listSize, search = {}) => {
  try {
    const query = buildQueryParams({
      pageNo,
      listSize: listSize ?? 10,
      ...search,
    });

    return await request(`/members?${query}`);
  } catch (e) {
    return {
      result: { count: 0, result: [] },
      pagination: {},
      error: "서비스가 잠시 중단되었습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};

export const resetMemberPassword = async (uuid, modRsn) => {
  return await request(`/member/passwordReset`, {
    method: "POST",
    body: JSON.stringify({ uuid, modRsn }),
  });
};

export const selectDeleteMember = async (id, deleteComment) => {
  return await request(`/members/delete`, {
    method: "POST",
    body: JSON.stringify({ uuid: id, delRsn: deleteComment }),
  });
};

export const fetchMemberDetail = async (uuid) => {
  try {
    return await request(`/memberDetail/${uuid}`);
  } catch (err) {
    console.error(err);
    return {
      data: null,
      surveyList: [],
      status: "fail",
      error: "서비스가 잠시 중단되었습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};

export const fetchManagerMyPage = async () => {
  return await request(`/manager/mypage`);
};

export const addManagerMyPageIp = async (ip) => {
  return await request(`/manager/mypage/ip`, {
    method: "POST",
    body: JSON.stringify({ ip }),
  });
};

export const deleteManagerMyPageIp = async (ipId) => {
  return await request(`/manager/mypage/ip/${ipId}`, {
    method: "DELETE",
  });
};

export const updateManagerMyPageInfo = async (id, email, name) => {
  return await request(`/manager/mypage`, {
    method: "POST",
    body: JSON.stringify({
      id,
      managerEmail: email,
      name,
    }),
  });
};

export const changeMyManagerPassword = async ({
  currentPassword,
  newPassword,
  newPasswordConfirm,
}) => {
  return await request(`/manager/mypage/password`, {
    method: "POST",
    body: JSON.stringify({ currentPassword, newPassword, newPasswordConfirm }),
  });
};

const getBearerToken = () => {
  const token = localStorage.getItem("accessToken");
  return token ? (token.startsWith("Bearer ") ? token : `Bearer ${token}`) : "";
};

const downloadFile = async (url, fileName) => {
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: getBearerToken(),
    },
  });

  if (!response.ok) {
    alert("엑셀 다운로드에 실패했습니다.");
    return;
  }

  const blob = await response.blob();
  const objectUrl = window.URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.URL.revokeObjectURL(objectUrl);
};

export const downloadManagerExcel = async ({
  pageNo,
  listSize,
  searchType,
  searchKeyword,
  state,
}) => {
  const query = buildQueryParams({
    pageNo,
    listSize: listSize ?? 10,
    searchType,
    searchKeyword,
    state,
  });

  await downloadFile(`/managers/excel?${query}`, "관리자_목록.xlsx");
};

export const downloadLoginHistoryExcel = async (search) => {
  try {
    const query = buildQueryParams({
      role: search.role,
      id: search.userId,
      name: search.userName,
      company: search.company,
      loginDt: search.loginDt,
      blockYn: search.blockYn,
    });

    await downloadFile(`/loginHistory/excel?${query}`, "로그인_이력.xlsx");
  } catch (err) {
    console.error("로그인 이력 엑셀 다운로드 실패:", err);
    alert("엑셀 다운로드 중 오류가 발생했습니다.");
  }
};

export const downloadMemberExcel = async ({ pageNo, listSize, search }) => {
  try {
    const query = buildQueryParams({
      pageNo,
      listSize: listSize ?? 10,
      ...search,
    });

    await downloadFile(`/members/excel?${query}`, "회원_목록.xlsx");
  } catch (err) {
    console.error("회원 목록 엑셀 다운로드 실패:", err);
    alert("회원 목록 엑셀 다운로드 실패:");
  }
};

export const verifyManagerPassword = async (password) => {
  try {
    return await request(`/manager/verify-password`, {
      method: "POST",
      body: JSON.stringify({ pwd: password }),
    });
  } catch (err) {
    console.error("비밀번호 확인 중 오류:", err);
    return {
      ok: false,
      error: "서비스가 잠시 중단되었습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};
