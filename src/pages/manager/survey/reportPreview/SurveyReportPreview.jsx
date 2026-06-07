import { useEffect, useMemo, useState } from "react";
// import styles from "./Report.module.css";
import { useParams } from "react-router-dom";
import { fetchReport } from "@api/surveyManagerFetch";
import ScaleChart from "./ScaleChart";
import ChoiceChart from "./ChoiceChart";

const SurveyReportPreview = () => {
  const { surveyId } = useParams();

  const [report, setReport] = useState(null);

  useEffect(() => {
    async function loadReport() {
      try {
        const response = await fetchReport(surveyId);
        setReport(response.result);
      } catch (error) {
        console.error(error);
      }
    }

    loadReport();
  }, [surveyId]);

  const scaleGroups = useMemo(() => {
    if (!report?.scale) return [];

    const grouped = report.scale.reduce((acc, cur) => {
      const key = `${cur.displayOrder}_${cur.question}`;

      if (!acc[key]) {
        acc[key] = {
          displayOrder: cur.displayOrder,
          question: cur.question,
          trend: [],
        };
      }

      acc[key].trend.push(cur);

      return acc;
    }, {});

    return Object.values(grouped).sort(
      (a, b) => a.displayOrder - b.displayOrder,
    );
  }, [report]);

  const choiceGroups = useMemo(() => {
    if (!report?.choice) return [];

    const grouped = report.choice.reduce((acc, cur) => {
      const key = `${cur.displayOrder}_${cur.question}`;

      if (!acc[key]) {
        acc[key] = {
          displayOrder: cur.displayOrder,
          question: cur.question,
          trend: [],
        };
      }

      acc[key].trend.push(cur);

      return acc;
    }, {});

    return Object.values(grouped).sort(
      (a, b) => a.displayOrder - b.displayOrder,
    );
  }, [report]);

  if (!report) {
    return <div>로딩중...</div>;
  }

  return (
    <div>
      <h1>{report.summary?.srvyTtl}</h1>

      <h2>척도형 문항</h2>

      {scaleGroups.map((item) => (
        <ScaleChart
          key={`${item.displayOrder}_${item.question}`}
          question={item.question}
          trend={item.trend}
        />
      ))}

      <h2>선택형 문항</h2>

      {choiceGroups.map((item) => (
        <ChoiceChart
          key={`${item.displayOrder}_${item.question}`}
          question={item.question}
          data={item.trend}
        />
      ))}
    </div>
  );
};

export default SurveyReportPreview;
