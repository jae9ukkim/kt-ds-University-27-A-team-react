import { Line } from "react-chartjs-2";
import styles from "./Chart.module.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import Table from "@common/table/Table";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
);

const ScaleChart = ({ question, trend }) => {
  const sortedTrend = [...trend].sort((a, b) => a.lvl - b.lvl);

  const data = {
    labels: sortedTrend.map((item) => `${item.lvl}차`),

    datasets: [
      {
        label: question,

        data: sortedTrend.map((item) => item.avgScore),
        borderColor: "#1d4ed8",

        backgroundColor: "rgba(29,78,216,0.15)",

        pointBackgroundColor: "#1d4ed8",

        pointRadius: 5,

        tension: 0.3,
      },
    ],
  };

  const scaleColumns = [
    {
      header: "차수",
      key: "lvl",
      align: "center",
      render: (item) => `${item.lvl}차`,
    },
    {
      header: "평균점수",
      key: "avgScore",
      align: "center",
    },
  ];

  const current = sortedTrend[sortedTrend.length - 1];

  const previous = sortedTrend[sortedTrend.length - 2];

  const currentScore = current?.avgScore ?? 0;

  const previousScore = previous?.avgScore ?? 0;

  const diff = currentScore - previousScore;

  const changeRate = previousScore
    ? ((diff / previousScore) * 100).toFixed(1)
    : 0;

  const trendLabel = diff > 0 ? "상승 ▲" : diff < 0 ? "하락 ▼" : "유지";

  return (
    <div className={styles.chart}>
      <h4>{question}</h4>
      <Line data={data} />
      <Table columns={scaleColumns} data={sortedTrend} rowKey="lvl" />
      <div className="summary-cards">
        <div className="summary-card">
          <span>현재 평균</span>
          <strong>{currentScore.toFixed(2)}</strong>
        </div>

        <div className="summary-card">
          <span>변화량</span>

          <strong className={diff >= 0 ? styles.positive : styles.negative}>
            {diff >= 0 ? "+" : ""}
            {diff.toFixed(2)}
          </strong>
        </div>

        <div className="summary-card">
          <span>변화율</span>

          <strong className={diff >= 0 ? styles.positive : styles.negative}>
            {diff >= 0 ? "+" : ""}
            {changeRate}%
          </strong>
        </div>

        <div className="summary-card">
          <span>추세</span>

          <strong className={diff >= 0 ? styles.positive : styles.negative}>
            {trendLabel}
          </strong>
        </div>
      </div>
    </div>
  );
};

export default ScaleChart;
