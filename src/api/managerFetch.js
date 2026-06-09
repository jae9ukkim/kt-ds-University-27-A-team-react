const BASE_URL = "http://localhost:8080/api";

const DEFAULT_ERROR_MESSAGE =
  "서비스가 잠시 중단되었습니다. 잠시 후 다시 시도해주세요.";

const getAccessToken = () => {
  return localStorage.getItem("accessToken");
};

const getJsonHeaders = () => {
  const accessToken = getAccessToken();

  return {
    "Content-Type": "application/json",
    Authorization: accessToken || "",
  };
};

const getAuthHeaders = () => {
  const accessToken = getAccessToken();

  return {
    Authorization: accessToken || "",
  };
};

const getServerErrorMessage = (
  data,
  defaultMessage = DEFAULT_ERROR_MESSAGE,
) => {
  return (
    data?.errors?.[0]?.defaultMessage ||
    data?.message ||
    data?.error ||
    defaultMessage
  );
};

const request = async (endpoint, options = {}) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...getJsonHeaders(),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw {
      status: response.status,
      message: getServerErrorMessage(data),
      data,
    };
  }

  return data;
};

const downloadExcelFile = async ({
  endpoint,
  fileName,
  errorMessage = "엑셀 다운로드에 실패했습니다.",
}) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);

    alert(getServerErrorMessage(data, errorMessage));
    return;
  }

  const blob = await response.blob();

  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");

  a.href = url;
  a.download = fileName;

  document.body.appendChild(a);
  a.click();
  a.remove();

  window.URL.revokeObjectURL(url);
};

export const fetchManagerList = async (
  pageNo,
  listSize,
  searchType,
  searchKeyword,
  state,
) => {
  try {
    return await request(
      `/managers?pageNo=${pageNo}&listSize=${listSize ?? 10
      }&searchType=${searchType ?? ""}&searchKeyword=${searchKeyword ?? ""
      }&state=${state ?? ""}`,
      {
        method: "GET",
      },
    );
  } catch (err) {
    return {
      result: { count: 0, result: [] },
      pagination: {},
      error: err.message || DEFAULT_ERROR_MESSAGE,
    };
  }
};

export const stateChangeManagers = async (id, stateComment) => {
  try {
    console.log(id, stateComment);

    return await request("/managers/stateChange", {
      method: "POST",
      body: JSON.stringify({
        id,
        stateComment,
      }),
    });
  } catch (err) {
    console.error("비활성화 중 오류:", err);
    throw err;
  }
};

export const registManager = async (payload) => {
  try {
    return await request("/manager/regist", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  } catch (err) {
    throw new Error(err.message || "서버 오류 발생");
  }
};

export const fetchManagerDetail = async (id) => {
  try {
    return await request(`/managerDetail/${id}`, {
      method: "GET",
    });
  } catch (err) {
    console.error("매니저 상세 조회 중 오류:", err);

    return {
      error: err.message || DEFAULT_ERROR_MESSAGE,
    };
  }
};

export const updateManagerInfo = async (
  id,
  managerId,
  managerEmail,
  userName,
) => {
  try {
    return await request(`/managerDetail/update/${id}`, {
      method: "POST",
      body: JSON.stringify({
        managerId,
        managerEmail,
        name: userName,
      }),
    });
  } catch (err) {
    console.error("매니저 정보 수정 중 오류:", err);
    throw err;
  }
};

export const resetManagerPassword = async (id, modRsn) => {
  try {
    return await request("/manager/passwordReset", {
      method: "POST",
      body: JSON.stringify({
        id,
        modRsn,
      }),
    });
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const fetchLoginHistoryList = async (search) => {
  try {
    const queryParams = new URLSearchParams({
      role: search?.role ?? "",
      id: search?.userId ?? "",
      name: search?.userName ?? "",
      company: search?.company ?? "",
      loginDt: search?.loginDt ?? "",
      blockYn: search?.blockYn ?? "",
    });

    return await request(`/loginHistory?${queryParams.toString()}`, {
      method: "GET",
    });
  } catch (err) {
    console.error(err);

    return {
      result: [],
      error: err.message || DEFAULT_ERROR_MESSAGE,
    };
  }
};

export const fetchMemberList = async (pageNo, listSize, search = {}) => {
  try {
    const params = new URLSearchParams();

    params.append("pageNo", pageNo);
    params.append("listSize", listSize ?? 10);

    Object.entries(search).forEach(([key, value]) => {
      if (value) {
        params.append(key, value);
      }
    });

    return await request(`/members?${params.toString()}`, {
      method: "GET",
    });
  } catch (err) {
    return {
      result: { count: 0, result: [] },
      pagination: {},
      error: err.message || DEFAULT_ERROR_MESSAGE,
    };
  }
};

export const resetMemberPassword = async (uuid, modRsn) => {
  try {
    return await request("/member/passwordReset", {
      method: "POST",
      body: JSON.stringify({
        uuid,
        modRsn,
      }),
    });
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const selectDeleteMember = async (id, deleteComment) => {
  try {
    return await request("/members/delete", {
      method: "POST",
      body: JSON.stringify({
        uuid: id,
        delRsn: deleteComment,
      }),
    });
  } catch (err) {
    console.error("비활성화 중 오류:", err);
    throw err;
  }
};

export const fetchMemberDetail = async (uuid) => {
  try {
    return await request(`/memberDetail/${uuid}`, {
      method: "GET",
    });
  } catch (err) {
    console.error("회원 상세 조회 중 오류:", err);

    return {
      data: null,
      surveyList: [],
      status: "fail",
      error: err.message || DEFAULT_ERROR_MESSAGE,
    };
  }
};

export const fetchManagerMyPage = async () => {
  try {
    return await request("/manager/mypage", {
      method: "GET",
    });
  } catch (err) {
    console.error("관리자 마이페이지 조회 중 오류:", err);

    return {
      uuid: "",
      id: "",
      managerEmail: "",
      ip: [],
      error: err.message || DEFAULT_ERROR_MESSAGE,
    };
  }
};

export const addManagerMyPageIp = async (ip) => {
  return await request("/manager/mypage/ip", {
    method: "POST",
    body: JSON.stringify({
      ip,
    }),
  });
};

export const deleteManagerMyPageIp = async (ipId) => {
  return await request(`/manager/mypage/ip/${ipId}`, {
    method: "DELETE",
  });
};

export const updateManagerMyPageInfo = async (id, email, name) => {
  return await request("/manager/mypage", {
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
  try {
    const response = await fetch(`${BASE_URL}/manager/mypage/password`, {
      method: "POST",
      headers: getJsonHeaders(),
      body: JSON.stringify({
        currentPassword,
        newPassword,
        newPasswordConfirm,
      }),
    });

    const result = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        ...result,
        error: getServerErrorMessage(result),
      };
    }

    return result;
  } catch (err) {
    console.error("비밀번호 변경 중 오류:", err);

    return {
      error: DEFAULT_ERROR_MESSAGE,
    };
  }
};

export const downloadManagerExcel = async ({
  pageNo,
  listSize,
  searchType,
  searchKeyword,
  state,
  downRsn,
  fileName,
}) => {
  try {
    const params = new URLSearchParams();

    params.append("pageNo", pageNo);
    params.append("listSize", listSize ?? 10);

    params.append("searchType", searchType ?? "");
    params.append("searchKeyword", searchKeyword ?? "");
    params.append("state", state ?? "");

    params.append("downRsn", downRsn ?? "");
    params.append("fileName", fileName ?? "");

    const response = await fetch(
      `${BASE_URL}/managers/excel?${params.toString()}`,
      {
        method: "GET",
        headers: getAuthHeaders(),
      },
    );

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      alert(getServerErrorMessage(data, "엑셀 다운로드에 실패했습니다."));
      return;
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;

    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error("관리자 목록 엑셀 다운로드 실패:", err);
    alert(err.message || "엑셀 다운로드 중 오류가 발생했습니다.");
  }
};

export const downloadLoginHistoryExcel = async (search) => {
  try {
    const queryParams = new URLSearchParams();

    queryParams.append("role", search?.role ?? "");
    queryParams.append("id", search?.userId ?? "");
    queryParams.append("name", search?.userName ?? "");
    queryParams.append("company", search?.company ?? "");
    queryParams.append("loginDt", search?.loginDt ?? "");
    queryParams.append("blockYn", search?.blockYn ?? "");

    queryParams.append("downRsn", search?.downRsn ?? "");
    queryParams.append("fileName", search?.fileName ?? "");

    const response = await fetch(
      `${BASE_URL}/loginHistory/excel?${queryParams.toString()}`,
      {
        method: "GET",
        headers: getAuthHeaders(),
      },
    );

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      alert(getServerErrorMessage(data, "엑셀 다운로드에 실패했습니다."));
      return;
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = search.fileName;

    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error("로그인 이력 엑셀 다운로드 실패:", err);
    alert(err.message || "엑셀 다운로드 중 오류가 발생했습니다.");
  }
};

export const downloadMemberExcel = async ({
  pageNo,
  listSize,
  search,
  downRsn,
  fileName,
}) => {
  try {
    const params = new URLSearchParams();

    params.append("pageNo", pageNo);
    params.append("listSize", listSize ?? 10);

    params.append("id", search?.id ?? "");
    params.append("company", search?.company ?? "");
    params.append("name", search?.name ?? "");
    params.append("email", search?.email ?? "");
    params.append("startDt", search?.startDt ?? "");
    params.append("endDt", search?.endDt ?? "");
    params.append("blockYn", search?.blockYn ?? "");

    params.append("downRsn", downRsn ?? "");
    params.append("fileName", fileName ?? "");

    const response = await fetch(
      `${BASE_URL}/members/excel?${params.toString()}`,
      {
        method: "GET",
        headers: getAuthHeaders(),
      },
    );

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      alert(getServerErrorMessage(data, "엑셀 다운로드에 실패했습니다."));
      return;
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;

    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error("회원 목록 엑셀 다운로드 실패:", err);
    alert(err.message || "엑셀 다운로드 중 오류가 발생했습니다.");
  }
};

export const verifyManagerPassword = async (password) => {
  try {
    const response = await fetch(`${BASE_URL}/manager/verify-password`, {
      method: "POST",
      headers: getJsonHeaders(),
      body: JSON.stringify({
        pwd: password,
      }),
    });

    const result = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        ok: false,
        ...result,
        error: getServerErrorMessage(result),
      };
    }

    return {
      ok: true,
      ...result,
    };
  } catch (err) {
    console.error("비밀번호 확인 중 오류:", err);

    return {
      ok: false,
      error: DEFAULT_ERROR_MESSAGE,
    };
  }
};
export const fetchExcelDownHistoryList = async (search = {}) => {
  try {
    const params = new URLSearchParams();

    params.append("downRsn", search?.downRsn ?? "");
    params.append("fileName", search?.fileName ?? "");
    params.append("startDt", search?.startDt ?? "");
    params.append("endDt", search?.endDt ?? "");
    params.append("id", search?.id ?? "");
    params.append("name", search?.name ?? "");

    return await request(`/excelDownHistory?${params.toString()}`, {
      method: "GET",
    });
  } catch (err) {
    console.error("엑셀 다운로드 이력 조회 실패:", err);

    return {
      result: [],
      error: err.message || DEFAULT_ERROR_MESSAGE,
    };
  }
};

/**
 * 슈퍼 관리자 메인페이지용 패치
 * 1. 매니저 정보 가져오가  /superManager/getManager
 * 2. 멤버 정보 가져오기    /superManager/getMember
 * 3. 설문 정보 가져오기 등 /superManager/getSurvey
 */
export const fetchManagerInfo = async () => {
  return await request(`/superManager/getManager`, {
    method: "GET",
  });
};
export const fetchMemberInfo = async () => {
  return await request(`/superManager/getMember`, {
    method: "GET",
  });
};
export const fetchSurvyInfo = async () => {
  return await request(`/superManager/getSurvey`, {
    method: "GET",
  });
};
export const fetchInitIpCheck = async () => {
  return await request(`/manager/checkIp`, {
    method: "GET",
  });
}


export const fetchManagerAuthorization = async (adminId, adminPassword) => {
  return await request(`/manager/authorization`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id: adminId, pwd: adminPassword }),
  });
}

export const fetchTicketValidationCheck = async (token) => {
  return await request(`/manager/ticketvalidation/${token}`, {
    method: "GET",
  });
}

export const fetchChangePwdHandler = async (token, chgpwd) => {
  return await request(`/manager/changepwd`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ token, pwd: chgpwd }),
  });
}