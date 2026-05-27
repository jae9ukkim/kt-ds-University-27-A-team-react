import { Link } from "react-router-dom";

// 상태 스타일 함수 (재사용 가능)
export const STATUS_MAP = {
  NOT_STARTED: { label: "작성하기", class: "wait" },
  IN_PROGRESS: { label: "작성 중", class: "progress" },
  SUBMITTED: { label: "제출 완료", class: "complete" },
  CANCELED: { label: "작성 취소", class: "expired" },
  EXPIRED: { label: "기간 만료", class: "expired" },
};

// 설문 만료 여부 체크
export const isSurveyExpired = (endDate) => {
  if (!endDate) {
    return false;
  }

  const now = new Date();

  const surveyEndDate = new Date(endDate);
  surveyEndDate.setHours(23, 59, 59, 999);

  return now > surveyEndDate;
};

// 실제 화면에 표시할 상태 계산
export const getDisplayStatus = (item) => {
  const status = item?.status ?? "NOT_STARTED";

  // 제출/취소는 유지
  if (status === "SUBMITTED" || status === "CANCELED") {
    return status;
  }

  // 기간 만료 우선 체크
  if (isSurveyExpired(item?.endDate)) {
    return "EXPIRED";
  }

  return status;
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
    key: "state",
    align: "center",
    width: "120px",
    render: (item, tableStyles) => {
      const statusInfo =
        STATUS_MAP[item.displayStatus] ?? STATUS_MAP.NOT_STARTED;

      return (
        <span
          className={`${tableStyles.status} ${
            tableStyles[statusInfo.class] ?? ""
          }`}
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
