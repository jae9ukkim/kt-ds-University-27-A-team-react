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

  return (
    <div className={styles.chart}>
      <h4>{question}</h4>

      <Line data={data} />
    </div>
  );
};

export default ScaleChart;
