import { Link } from "react-router-dom";

import styles from "./SurveyTable.module.css";

// 설문 목록 테이블 컴포넌트
const SurveyTable = ({ surveys }) => {
  return (
    <table className={styles.surveyTable}>
      {/* 테이블 헤더 */}
      <thead>
        <tr>
          <th>번호</th>
          <th>설문 제목</th>
          <th>상태</th>
          <th>설문 기간</th>
        </tr>
      </thead>

      {/* 테이블 본문 */}
      <tbody>
        {surveys.map((survey) => (
          // 설문 한 행
          <tr key={survey.id}>
            {/* 설문 번호 */}
            <td>{survey.id}</td>

            {/* 설문 제목 */}
            <td className={styles.title}>
              {/* 상세 페이지 이동 */}
              <Link to={`/survey/${survey.id}`} className={styles.titleLink}>
                {survey.title}
              </Link>
            </td>

            {/* 설문 상태 */}
            <td>
              <span
                className={`${styles.status} ${
                  survey.status === "응답 중"
                    ? styles.progress
                    : survey.status === "미응답"
                      ? styles.wait
                      : survey.status === "제출 완료"
                        ? styles.complete
                        : styles.expired
                }`}
              >
                {survey.status}
              </span>
            </td>

            {/* 설문 기간 */}
            <td>
              {survey.startDate} ~{survey.endDate}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SurveyTable;
