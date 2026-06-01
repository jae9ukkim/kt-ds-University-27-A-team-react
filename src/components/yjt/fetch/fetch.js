export const fetchManagerList = async (
  pageNo,
  listSize,
  searchType,
  searchKeyword,
  state,
) => {
  try {
    const accessToken = localStorage.getItem("accessToken");
    const fetchResult = await fetch(
      `http://localhost:8080/api/managers?pageNo=${pageNo}&listSize=${listSize ?? 10}&searchType=${searchType}&searchKeyword=${searchKeyword}&state=${state}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: accessToken,
        },
      },
    );
    const listResult = await fetchResult.json();
    return listResult;
  } catch (e) {
    return {
      result: { count: 0, result: [] },
      pagination: {},
      error: "서비스가 잠시 중단되었습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};
export const stateChangeManagers = async (id, stateComment) => {
  const accessToken = localStorage.getItem("accessToken");
  try {
    console.log(id, stateComment);

    const response = await fetch(
      "http://localhost:8080/api/managers/stateChange",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",

          Authorization: accessToken,
        },
        body: JSON.stringify({
          id: id,
          stateComment: stateComment,
        }),
      },
    );

    if (!response.ok) {
      throw new Error("비활성화 요청 실패");
    }

    return await response.json(); // 서버 응답 반환
  } catch (err) {
    console.error("비활성화 중 오류:", err);
    throw err;
  }
};

// src/api/manager.js

export const registManager = async (payload) => {
  const accessToken = localStorage.getItem("accessToken");
  const response = await fetch("http://localhost:8080/api/manager/regist", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: accessToken,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    // 여기서 throw → 호출하는 쪽에서 catch
    throw new Error("서버 오류 발생");
  }

  return response.json();
};
// src/api/manager.js

export const fetchManagerDetail = async (id) => {
  const accessToken = localStorage.getItem("accessToken");
  try {
    const response = await fetch(
      `http://localhost:8080/api/managerDetail/${id}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",

          Authorization: accessToken,
        },
      },
    );

    if (!response.ok) {
      throw new Error("매니저 상세 조회 실패");
    }

    const detailResult = await response.json();
    return detailResult;
  } catch (err) {
    console.error("매니저 상세 조회 중 오류:", err);
    return {
      error: "서비스가 잠시 중단되었습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};
export const updateManagerInfo = async (
  id,
  managerId,
  managerEmail,
  userName,
) => {
  const accessToken = localStorage.getItem("accessToken");
  try {
    const response = await fetch(
      `http://localhost:8080/api/managerDetail/update/${id}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: accessToken,
        },
        body: JSON.stringify({
          managerId: managerId,
          managerEmail: managerEmail,
          name: userName,
        }),
      },
    );

    if (!response.ok) {
      throw new Error("매니저 정보 수정 실패");
    }

    return await response.json();
  } catch (err) {
    console.error("매니저 정보 수정 중 오류:", err);
    throw err;
  }
};
export const resetManagerPassword = async (id, modRsn) => {
  try {
    const accessToken = localStorage.getItem("accessToken");
    const response = await fetch(
      "http://localhost:8080/api/manager/passwordReset",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",

          Authorization: accessToken,
        },
        body: JSON.stringify({
          id,
          modRsn,
        }),
      },
    );

    if (!response.ok) {
      throw new Error("비밀번호 초기화 실패");
    }

    return await response.json();
  } catch (err) {
    console.error(err);
    throw err;
  }
};
export const fetchLoginHistoryList = async (search) => {
  try {
    const queryParams = new URLSearchParams({
      role: search.role,
      id: search.userId,
      name: search.userName,
      company: search.company,
      loginDt: search.loginDt,
      blockYn: search.blockYn,
    });

    const accessToken = localStorage.getItem("accessToken");
    const response = await fetch(
      `http://localhost:8080/api/loginHistory?${queryParams}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: accessToken,
        },
      },
    );

    if (!response.ok) {
      throw new Error("로그인 이력 조회 실패");
    }

    return await response.json();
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
    const accessToken = localStorage.getItem("accessToken");
    const params = new URLSearchParams();

    params.append("pageNo", pageNo);
    params.append("listSize", listSize ?? 10);

    // 검색조건 여러 개 자동 추가
    Object.entries(search).forEach(([key, value]) => {
      if (value) {
        params.append(key, value);
      }
    });

    const fetchResult = await fetch(
      `http://localhost:8080/api/members?${params.toString()}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: accessToken,
        },
      },
    );

    const listResult = await fetchResult.json();

    return listResult;
  } catch (e) {
    return {
      result: { count: 0, result: [] },
      pagination: {},
      error: "서비스가 잠시 중단되었습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};
export const resetMemberPassword = async (uuid, modRsn) => {
  try {
    const accessToken = localStorage.getItem("accessToken");
    const response = await fetch(
      "http://localhost:8080/api/member/passwordReset",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: accessToken,
        },
        body: JSON.stringify({
          uuid,
          modRsn,
        }),
      },
    );

    if (!response.ok) {
      throw new Error("비밀번호 초기화 실패");
    }

    return await response.json();
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const selectDeleteMember = async (id, deleteComment) => {
  try {
    const accessToken = localStorage.getItem("accessToken");

    const response = await fetch("http://localhost:8080/api/members/delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: accessToken,
      },
      body: JSON.stringify({
        uuid: id,
        delRsn: deleteComment,
      }),
    });

    if (!response.ok) {
      throw new Error("비활성화 요청 실패");
    }

    return await response.json(); // 서버 응답 반환
  } catch (err) {
    console.error("비활성화 중 오류:", err);
    throw err;
  }
};
export const fetchMemberDetail = async (uuid) => {
  const accessToken = localStorage.getItem("accessToken");
  try {
    const response = await fetch(
      `http://localhost:8080/api/memberDetail/${uuid}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",

          Authorization: accessToken,
        },
      },
    );

    if (!response.ok) {
      throw new Error("회원 상세 조회 실패");
    }

    return await response.json();
  } catch (err) {
    console.error("회원 상세 조회 중 오류:", err);
    return {
      data: null,
      surveyList: [],
      status: "fail",
      error: "서비스가 잠시 중단되었습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};
export const fetchManagerMyPage = async () => {
  const accessToken = localStorage.getItem("accessToken");

  try {
    const response = await fetch("http://localhost:8080/api/manager/mypage", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: accessToken,
      },
    });

    if (!response.ok) {
      throw new Error("관리자 마이페이지 조회 실패");
    }

    return await response.json();
  } catch (err) {
    console.error("관리자 마이페이지 조회 중 오류:", err);
    return {
      uuid: "",
      id: "",
      managerEmail: "",
      ip: [],
      error: "서비스가 잠시 중단되었습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};
export const addManagerMyPageIp = async (ip) => {
  const accessToken = localStorage.getItem("accessToken");

  const response = await fetch("http://localhost:8080/api/manager/mypage/ip", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: accessToken,
    },
    body: JSON.stringify({
      ip,
    }),
  });

  if (!response.ok) {
    throw new Error("IP 추가 실패");
  }

  return await response.json();
};

export const deleteManagerMyPageIp = async (ipId) => {
  const accessToken = localStorage.getItem("accessToken");

  const response = await fetch(
    `http://localhost:8080/api/manager/mypage/ip/${ipId}`,
    {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: accessToken,
      },
    },
  );

  if (!response.ok) {
    throw new Error("IP 삭제 실패");
  }

  return await response.json();
};
export const updateManagerMyPageInfo = async (id, email, name) => {
  const accessToken = localStorage.getItem("accessToken");

  const response = await fetch("http://localhost:8080/api/manager/mypage", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: accessToken,
    },
    body: JSON.stringify({
      id: id,
      managerEmail: email,
      name: name,
    }),
  });

  if (!response.ok) {
    throw new Error("마이페이지 정보 수정 실패");
  }

  return await response.json();
};
export const changeMyManagerPassword = async ({
  currentPassword,
  newPassword,
  newPasswordConfirm,
}) => {
  const accessToken = localStorage.getItem("accessToken");

  const response = await fetch(
    "http://localhost:8080/api/manager/mypage/password",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: accessToken,
      },
      body: JSON.stringify({
        currentPassword,
        newPassword,
        newPasswordConfirm,
      }),
    },
  );

  const result = await response.json();

  if (!response.ok) {
    return result;
  }

  return result;
};
export const downloadManagerExcel = async ({
  pageNo,
  listSize,
  searchType,
  searchKeyword,
  state,
}) => {
  try {
    const accessToken = localStorage.getItem("accessToken");

    const params = new URLSearchParams();

    params.append("pageNo", pageNo);
    params.append("listSize", listSize ?? 10);

    if (searchType) {
      params.append("searchType", searchType);
    }

    if (searchKeyword) {
      params.append("searchKeyword", searchKeyword);
    }

    if (state) {
      params.append("state", state);
    }

    const response = await fetch(
      `http://localhost:8080/api/managers/excel?${params.toString()}`,
      {
        method: "GET",
        headers: {
          Authorization: accessToken,
        },
      },
    );

    if (!response.ok) {
      alert("엑셀 다운로드에 실패했습니다.");
      return;
    }

    const blob = await response.blob();

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "관리자_목록.xlsx";

    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  } catch (e) {
    console.error("엑셀 다운로드 실패:", e);
    alert("엑셀 다운로드 중 오류가 발생했습니다.");
  }
};
export const downloadLoginHistoryExcel = async (search) => {
  try {
    const accessToken = localStorage.getItem("accessToken");

    const queryParams = new URLSearchParams({
      role: search.role,
      id: search.userId,
      name: search.userName,
      company: search.company,
      loginDt: search.loginDt,
      blockYn: search.blockYn,
    });

    const response = await fetch(
      `http://localhost:8080/api/loginHistory/excel?${queryParams.toString()}`,
      {
        method: "GET",
        headers: {
          Authorization: accessToken,
        },
      },
    );

    if (!response.ok) {
      alert("엑셀 다운로드에 실패했습니다.");
      return;
    }

    const blob = await response.blob();

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "로그인_이력.xlsx";

    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error("로그인 이력 엑셀 다운로드 실패:", err);
    alert("엑셀 다운로드 중 오류가 발생했습니다.");
  }
};
export const downloadMemberExcel = async ({ pageNo, listSize, search }) => {
  try {
    const accessToken = localStorage.getItem("accessToken");

    const params = new URLSearchParams();

    params.append("pageNo", pageNo);
    params.append("listSize", listSize ?? 10);

    Object.entries(search || {}).forEach(([key, value]) => {
      if (value) {
        params.append(key, value);
      }
    });

    const response = await fetch(
      `http://localhost:8080/api/members/excel?${params.toString()}`,
      {
        method: "GET",
        headers: {
          Authorization: accessToken,
        },
      },
    );

    if (!response.ok) {
      alert("엑셀 다운로드에 실패했습니다.");
      return;
    }

    const blob = await response.blob();

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "회원_목록.xlsx";

    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error("회원 목록 엑셀 다운로드 실패:", err);
    alert("엑셀 다운로드 중 오류가 발생했습니다.");
  }
};
export const verifyManagerPassword = async (password) => {
  const accessToken = localStorage.getItem("accessToken");

  try {
    const response = await fetch(
      "http://localhost:8080/api/manager/verify-password",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: accessToken,
        },
        body: JSON.stringify({
          pwd: password,
        }),
      },
    );

    const result = await response.json();

    return {
      ok: response.ok,
      ...result,
    };
  } catch (err) {
    console.error("비밀번호 확인 중 오류:", err);

    return {
      ok: false,
      error: "서비스가 잠시 중단되었습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};
