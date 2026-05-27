import { Link } from "react-router-dom";

const STATUS_MAP = {
  IN_PROGRESS: { label: "작성 중", class: "progress" },
  SUBMITTED: { label: "제출 완료", class: "complete" },
  CANCELED: { label: "취소됨", class: "expired" },
};

const getStatus = (item) => {
  return item?.status || null;
};

const surveyMemberColumns = [
  {
    header: "번호",
    key: "rowNo",
    align: "center",
    width: "80px",
  },

  {
    header: "설문 제목",
    key: "title",
    align: "left",
    render: (item, tableStyles) => (
      <Link
        to={`/mypage/view/${item.surveyId}`}
        className={tableStyles.titleLink}
      >
        {item.title || "-"}
      </Link>
    ),
  },

  {
    header: "상태",
    key: "status",
    align: "center",
    width: "120px",
    render: (item, tableStyles) => {
      const status = getStatus(item);

      const statusInfo = STATUS_MAP[status] || STATUS_MAP.IN_PROGRESS;

      return (
        <span
          className={`${tableStyles.status} ${tableStyles[statusInfo.class]}`}
        >
          {statusInfo.label}
        </span>
      );
    },
  },

  {
    header: "설문 기간",
    key: "period",
    align: "center",
    width: "240px",
    render: (item) => {
      return `${item.beginDate || "-"} ~ ${item.endDate || "-"}`;
    },
  },
];

export default surveyMemberColumns;
