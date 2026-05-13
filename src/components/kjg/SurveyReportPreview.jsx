import { useState } from "react";
import surveyStyles from "./Survey.module.css";
import reportData from "./reportData.json";
import { category, questions } from "./chartData.json";
import BarChart from "../common/chart/BarChart";
import tableStyles from "../common/table/Table.module.css";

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
      <div className={`flex ${surveyStyles.preview}`}>
        <div className={surveyStyles.previewHeaders}>설문 제목</div>
        <div className={surveyStyles.previewContent}>{title}</div>
      </div>
      <div className={`flex ${surveyStyles.preview}`}>
        <div className={surveyStyles.previewHeaders}>설문 부제목</div>
        <div className={surveyStyles.previewContent}>{subTitle}</div>
      </div>
      <div className={`flex ${surveyStyles.preview}`}>
        <div className={surveyStyles.previewHeaders}>설문 등록자</div>
        <div className={surveyStyles.previewContent}>{register}</div>
      </div>
      <div className={`flex ${surveyStyles.preview}`}>
        <div className={surveyStyles.previewHeaders}>설문 기간</div>
        <div className={surveyStyles.previewContent}>
          '{startDate} ~ '{endDate}
        </div>
      </div>
      <div className={`flex ${surveyStyles.preview}`}>
        <div className={surveyStyles.previewHeaders}>보고서 개요</div>
        <div className={surveyStyles.previewContent}>{overview}</div>
      </div>
      <div className={`flex ${surveyStyles.preview}`}>
        <div className={surveyStyles.previewHeaders}>전체 모집단 참여율</div>
        <div className={surveyStyles.previewContent}>
          <table className={tableStyles.table}>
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
      <div className={`flex ${surveyStyles.preview}`}>
        <div className={surveyStyles.previewHeaders}>
          수요 설문 분야 및 결과
        </div>
        <div className={surveyStyles.previewContent}>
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
