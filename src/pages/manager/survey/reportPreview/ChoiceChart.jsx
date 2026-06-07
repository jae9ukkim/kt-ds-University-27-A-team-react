import { Bar } from "react-chartjs-2";
import styles from "./Chart.module.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const getColor = (index, total) => {
  const hue = 220; // blue 계열

  const saturation = 70;

  const lightness = 35 + (index * 40) / total;

  return `hsl(
    ${hue},
    ${saturation}%,
    ${lightness}%
  )`;
};

const ChoiceChart = ({ question, data }) => {
  const levels = [...new Set(data.map((item) => item.lvl))].sort();

  const options = [...new Set(data.map((item) => item.srvyOption))];

  const datasets = options.map((option, index) => ({
    label: option,
    backgroundColor: getColor(index, options.length),

    borderColor: getColor(index, options.length),

    borderWidth: 1,

    data: levels.map((lvl) => {
      const found = data.find(
        (item) => item.lvl === lvl && item.srvyOption === option,
      );

      return found ? found.rate : 0;
    }),
  }));

  const chartData = {
    labels: levels.map((lvl) => `${lvl}차`),

    datasets,
  };

  const optionsConfig = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "right",
      },
    },

    scales: {
      y: {
        beginAtZero: true,

        max: 100,
      },
    },
  };

  return (
    <div className={styles.chart}>
      <h4>{question}</h4>

      <Bar data={chartData} options={optionsConfig} />
    </div>
  );
};

export default ChoiceChart;
