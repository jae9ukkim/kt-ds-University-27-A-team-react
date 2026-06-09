import { getLoginStatusClass } from "../../../utils/managerListState.js";

export const loginHistoryTableHeaders = [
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
    render: (item) => {
      const company = item.company?.trim();

      return company === "-" ? "관리자" : item.company;
    },
  },
  {
    header: "상태",
    key: "blockYn",
    render: (item, tableStyles) => (
      <span
        className={`${tableStyles.blockYn} ${
          tableStyles[getLoginStatusClass(item.blockYn)]
        }`}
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
