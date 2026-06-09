import { Link } from "react-router-dom";
import { getStatusClass } from "../../../utils/managerListState.js";

const isDeletedMember = (item) =>
  item.displayId === "-" && item.name === "-" && item.email === "-";

const deletedTextStyle = {
  color: "#8b0000",
  textDecorationLine: "line-through",
  textDecorationColor: "#7c7c7c",
  textDecorationThickness: "2px",
  fontWeight: 300,
};

const renderDeletedText = (item, value) => {
  if (!isDeletedMember(item)) {
    return value;
  }

  return <span style={deletedTextStyle}>{value}</span>;
};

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

            // 탈퇴/삭제 회원은 전체 선택에서 제외
            setSelectedId(
              currentData
                .filter(
                  (m) => !(m.id === "-" && m.name === "-" && m.email === "-"),
                )
                .map((m) => m.uuid),
            );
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
        disabled={isDeletedMember(item)}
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
    render: (item) => renderDeletedText(item, item.count),
  },
  {
    header: "아이디",
    key: "displayId",
    render: (item) => renderDeletedText(item, item.displayId),
  },
  {
    header: "회사명",
    key: "company",
    render: (item) => renderDeletedText(item, item.company),
  },
  {
    header: "생성일",
    key: "regDt",
    render: (item) => renderDeletedText(item, item.regDt),
  },
  {
    header: "이메일인증 유/무",
    key: "emailAccYn",
    render: (item, tableStyles) => {
      if (isDeletedMember(item)) {
        return renderDeletedText(item, item.emailAccYn);
      }

      return (
        <span
          className={`${tableStyles.emailAccYn} ${
            tableStyles[getStatusClass(item.emailAccYn)]
          }`}
        >
          {item.emailAccYn}
        </span>
      );
    },
  },
  {
    header: "이름",
    key: "name",
    render: (item, tableStyles) => (
      <Link
        to={`/memberDetail/${item.id}`}
        className={tableStyles.titleLink}
        style={isDeletedMember(item) ? deletedTextStyle : undefined}
      >
        {item.name}
      </Link>
    ),
  },
  {
    header: "계정잠금상태",
    key: "blockYn",
    render: (item, tableStyles) => {
      if (isDeletedMember(item)) {
        return renderDeletedText(item, item.blockYn);
      }

      return (
        <span
          className={`${tableStyles.status} ${
            tableStyles[getStatusClass(item.blockYn)]
          }`}
        >
          {item.blockYn}
        </span>
      );
    },
  },
];
