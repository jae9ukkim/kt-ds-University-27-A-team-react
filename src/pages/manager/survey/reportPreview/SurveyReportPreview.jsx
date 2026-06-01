import { useState } from "react";
import surveyStyles from "../Survey.module.css";
import reportData from "./reportData.json";
import { category, questions } from "./chartData.json";
import BarChart from "../../../../components/common/chart/BarChart";
import Table from "../../../../components/common/table/Table";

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

  const columns = [
    { header: "구분", key: "category", align: "center" },
    { header: "유효 모집단", key: "totalTargetCount", align: "center" },
    { header: "조사 참여자", key: "participantCount", align: "center" },
    { header: "참여율 (%)", key: "participationRate", align: "center" },
  ];
  const tableData = [
    {
      id: 1, // rowKey로 사용할 고유 값
      category: "참여기업",
      totalTargetCount,
      participantCount,
      participationRate,
    },
  ];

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
          <Table columns={columns} data={tableData} />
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
