import { Link } from "react-router-dom";
import { getStatusClass } from "../../../utils/managerListState.js";

export const getMemberTableHeaders = ({
  isAllSelected,
  setIsAllSelected,
  selectedId,
  setSelectedId,
  currentData,
}) => [
  {
    header: (
      <input
        type="checkbox"
        checked={isAllSelected}
        onChange={(e) => {
          if (e.target.checked) {
            setIsAllSelected(true);
            setSelectedId(currentData.map((m) => m.uuid));
          } else {
            setIsAllSelected(false);
            setSelectedId([]);
          }
        }}
      />
    ),
    key: "checkboxAll",
    render: (item) => (
      <input
        type="checkbox"
        checked={selectedId.includes(item.uuid)}
        onChange={(e) => {
          if (e.target.checked) {
            setSelectedId((prev) =>
              prev.includes(item.uuid) ? prev : [...prev, item.uuid],
            );
          } else {
            setSelectedId((prev) => prev.filter((uuid) => uuid !== item.uuid));
            setIsAllSelected(false);
          }
        }}
      />
    ),
  },
  {
    header: "번호",
    key: "count",
  },
  {
    header: "아이디",
    key: "displayId",
  },
  {
    header: "회사명",
    key: "company",
  },
  {
    header: "생성일",
    key: "regDt",
  },
  {
    header: "이메일인증 유/무",
    key: "emailAccYn",
    render: (item, tableStyles) => (
      <span
        className={`${tableStyles.emailAccYn} ${
          tableStyles[getStatusClass(item.emailAccYn)]
        }`}
      >
        {item.emailAccYn}
      </span>
    ),
  },
  {
    header: "이름",
    key: "name",
    render: (item, tableStyles) => (
      <Link to={`/memberDetail/${item.id}`} className={tableStyles.titleLink}>
        {item.name}
      </Link>
    ),
  },
  {
    header: "계정잠금상태",
    key: "blockYn",
    render: (item, tableStyles) => (
      <span
        className={`${tableStyles.status} ${
          tableStyles[getStatusClass(item.blockYn)]
        }`}
      >
        {item.blockYn}
      </span>
    ),
  },
];
