export const fetchManagerList = async (
  pageNo,
  listSize,
  searchType,
  searchKeyword,
) => {
  try {
    const fetchResult = await fetch(
      `http://localhost:8080/api/managers?pageNo=${pageNo}&listSize=${listSize ?? 10}&searchType=${searchType}&searchKeyword=${searchKeyword}`,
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
export const stateChangeManagers = async (id) => {
  try {
    console.log(id);

    const response = await fetch(
      "http://localhost:8080/api/managers/stateChange",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(id), // 선택된 id 배열 전달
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
  const response = await fetch("http://localhost:8080/api/manager/regist", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    // 여기서 throw → 호출하는 쪽에서 catch
    throw new Error("서버 오류 발생");
  }

  return response.json();
};
