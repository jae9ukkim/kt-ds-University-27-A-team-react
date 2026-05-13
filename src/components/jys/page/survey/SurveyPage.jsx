import { Link } from "react-router-dom";
import SurveyListTemplate from "./SurveyListTemplate";
import surveyListData from "../../data/surveyListData";

// 상태 스타일 함수
const getStatusClass = (status) => {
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

// 컬럼 정의
const columns = [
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

// 설문 조회
const SurveyPage = () => {
  return (
    <SurveyListTemplate
      title="진행 중인 설문"
      description="현재 참여 가능한 설문 목록입니다."
      columns={columns}
      data={surveyListData}
    />
  );
};

export default SurveyPage;
