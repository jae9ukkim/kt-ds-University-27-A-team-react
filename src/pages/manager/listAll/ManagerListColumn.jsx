import { Link } from "react-router-dom";
import { getStatusClass } from "../../../utils/managerListState.js";

const isInactiveManager = (item) => item.state === "N";

const inactiveTextStyle = {
  color: "#8b0000",
  textDecorationLine: "line-through",
  textDecorationColor: "#7c7c7c",
  textDecorationThickness: "2px",
  fontWeight: 300,
};

const renderInactiveText = (item, value) => {
  if (!isInactiveManager(item)) {
    return value;
  }

  return <span style={inactiveTextStyle}>{value}</span>;
};

export const getManagerTableHeaders = ({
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
    render: (item) => renderInactiveText(item, item.count),
  },
  {
    header: "아이디",
    key: "id",
    render: (item) => renderInactiveText(item, item.id),
  },
  {
    header: "이메일",
    key: "email",
    render: (item) => renderInactiveText(item, item.email),
  },
  {
    header: "이름",
    key: "name",

    render: (item, tableStyles) => (
      <Link
        to={`/managerDetail/${item.uuid}`}
        className={tableStyles.titleLink}
        style={isInactiveManager(item) ? inactiveTextStyle : undefined}
      >
        {item.name}
      </Link>
    ),
  },
  {
    header: "권한",
    key: "role",
    render: (item) => renderInactiveText(item, item.role),
  },
  {
    header: "활성화 상태",
    key: "state",
    render: (item, tableStyles) => {
      if (isInactiveManager(item)) {
        return renderInactiveText(item, item.state);
      }

      return (
        <span
          className={`${tableStyles.status} ${
            tableStyles[getStatusClass(item.state)]
          }`}
        >
          {item.state}
        </span>
      );
    },
  },
];
