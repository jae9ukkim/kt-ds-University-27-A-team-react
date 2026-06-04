import React from "react";

export const managerAndUserSelectData = [
  {
    name: "전체보기",
    value: "ROLE_SUPER",
  },
  {
    name: "관리자",
    value: "ROLE_MANAGER",
  },
  {
    name: "일반사용자",
    value: "ROLE_MEMBER",
  },
];
export const memberOnlySelectData = [
  {
    name: "일반사용자",
    value: "ROLE_MEMBER",
  },
];
export const stateData = [
  {
    value: "전체",
  },
  {
    value: "성공",
  },
  {
    value: "실패",
  },
  {
    value: "잠금",
  },
];
export const tableHeaders = [
  {
    header: "번호",
    key: "id",
  },
  {
    header: "권한",
    key: "role",
  },
  {
    header: "사용자 이름",
    key: "name",
  },
  {
    header: "회사명",
    key: "company",
  },
  {
    header: "상태",
    key: "blockYn",

    render: (item, tableStyles) => (
      <span
        className={`${tableStyles.blockYn} ${tableStyles[getStatusClass(item.blockYn)]}`}
      >
        {item.blockYn}
      </span>
    ),
  },
  {
    header: "로그인시간",
    key: "loginDt",
  },
  {
    header: "로그인IP",
    key: "loginIp",
  },
  {
    header: "누적실패횟수",
    key: "lgnFailCnt",
  },
];
export const getStatusClass = (status) => {
  switch (status) {
    case "전체":
      return "";

    case "성공":
      return "success";

    case "실패":
      return "fail";

    case "잠금":
      return "lock";

    default:
      return "default";
  }
};

