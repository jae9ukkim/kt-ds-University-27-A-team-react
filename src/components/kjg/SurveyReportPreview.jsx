import { useState } from "react";
import "./Survey.css";
import reportData from "./reportData.json";
import { category, questions } from "./chartData.json";
import BarChart from "../common/chart/BarChart";
import styles from "../common/table/Table.module.css";

const SurveyReportPreview = () => {
  const [
    {
      title,
      subTitle,
      register,
      startDate,
      endDate,
      overview,
      totalTargetCount,
      participantCount,
      participationRate,
    },
    setReportData,
  ] = useState(reportData.report);
  console.log(reportData.report);
  return (
    <div className="container">
      <div className="flex-row preview">
        <div className="preview-headers">설문 제목</div>
        <div className="preview-content">{title}</div>
      </div>
      <div className="flex-row preview">
        <div className="preview-headers">설문 부제목</div>
        <div className="preview-content">{subTitle}</div>
      </div>
      <div className="flex-row preview">
        <div className="preview-headers">설문 등록자</div>
        <div className="preview-content">{register}</div>
      </div>
      <div className="flex-row preview">
        <div className="preview-headers">설문 기간</div>
        <div className="preview-content">
          '{startDate} ~ '{endDate}
        </div>
      </div>
      <div className="flex-row preview">
        <div className="preview-headers">보고서 개요</div>
        <div className="preview-content">{overview}</div>
      </div>
      <div className="flex-row preview">
        <div className="preview-headers">전체 모집단 참여율</div>
        <div className="preview-content">
          <table className={styles.surveyTable}>
            <thead>
              <tr>
                <th>구분</th>
                <th>유효 모집단</th>
                <th>조사 참여자</th>
                <th>참여율 (%)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>참여기업</td>
                <td>{totalTargetCount}</td>
                <td>{participantCount}</td>
                <td>{participationRate}%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="flex-row preview">
        <div className="preview-headers">수요 설문 분야 및 결과</div>
        <div className="preview-content">
          <div>{category}</div>
          <div>
            {questions.map(
              ({ surveyTitle, labels, datasets: [{ label, data }] }) => {
                return (
                  <>
                    <div>{surveyTitle}</div>
                    <BarChart
                      labels={labels}
                      label={label}
                      chartData={data}
                    ></BarChart>
                  </>
                );
              },
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SurveyReportPreview;
