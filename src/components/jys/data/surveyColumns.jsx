// src/components/jys/data/surveyColumns.jsx
import { Link } from "react-router-dom";

// 상태 스타일 함수 (재사용 가능)
// 데이터 / 변수
export const getStatusClass = (status) => {
  switch (status) {
    case "응답 중":
      return "progress";
    case "미응답":
      return "wait";
    case "제출 완료":
      return "complete";
    default:
      return "expired";
  }
};

const surveyColumns = [
  {
    header: "번호",
    key: "id",
    width: "80px",
    align: "center",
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
    width: "120px",
    align: "center",

    render: (item, tableStyles) => (
      <span
        className={`
          ${tableStyles.status}
          ${tableStyles[getStatusClass(item.status)]}
        `}
      >
        {item.status}
      </span>
    ),
  },

  {
    header: "설문 기간",
    key: "period",
    width: "240px",
    align: "center",
    render: (item) => `${item.startDate} ~ ${item.endDate}`,
  },
];

export default surveyColumns;
