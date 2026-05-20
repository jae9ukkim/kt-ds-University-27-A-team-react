import { Link } from "react-router-dom";

// 상태 스타일 함수 (재사용 가능)
// 데이터 / 변수
export const STATUS_MAP = {
  IN_PROGRESS: { label: "응답 중", class: "progress" },
  WAITING: { label: "미응답", class: "wait" },
  COMPLETED: { label: "제출 완료", class: "complete" },
  EXPIRED: { label: "종료", class: "expired" },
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
      <Link to={`/survey/${item.id}`} className={tableStyles.titleLink}>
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
      const statusInfo = STATUS_MAP[item.status] || STATUS_MAP.EXPIRED;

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
    render: (item) => `${item.startDate} ~ ${item.endDate}`,
  },
];

export default surveyColumns;
