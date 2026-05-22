import { Link } from "react-router-dom";

// 상태 스타일 함수 (재사용 가능)
export const STATUS_MAP = {
  NOT_STARTED: { label: "응답하기", class: "wait" },
  IN_PROGRESS: { label: "응답 중", class: "progress" },
  SUBMITTED: { label: "응답 완료", class: "complete" },
  CANCELED: { label: "응답 취소", class: "expired" },
};

const surveyColumns = [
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
      <Link to={`/survey/${item.surveyId}`} className={tableStyles.titleLink}>
        {item.title}
      </Link>
    ),
  },

  {
    header: "상태",
    key: "status",
    align: "center",
    width: "120px",
    render: (item, tableStyles) => {
      const normalizedStatus = item?.status ?? "NOT_STARTED";

      const statusInfo = STATUS_MAP[normalizedStatus] ?? STATUS_MAP.NOT_STARTED;

      return (
        <span
          className={`${tableStyles.status} ${tableStyles[statusInfo.class] ?? ""}`}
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
      const start = item?.startDate ?? item?.beginDate ?? "-";
      const end = item?.endDate ?? item?.endDate ?? "-";

      return `${start} ~ ${end}`;
    },
  },
];

export default surveyColumns;
