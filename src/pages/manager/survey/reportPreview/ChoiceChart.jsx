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
import Table from "@common/table/Table";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const getColor = (index, total) => {
  const hue = 220; // blue 계열

  const saturation = 70;

  const lightness = 60 - (index * 40) / total;

  return `hsl(
    ${hue},
    ${saturation}%,
    ${lightness}%
  )`;
};

const ChoiceChart = ({ question, data }) => {
  const levels = [...new Set(data.map((item) => item.lvl))].sort(
    (a, b) => a - b,
  );

  const options = [...new Set(data.map((item) => item.srvyOption))];

  const datasets = levels.map((lvl, index) => ({
    label: `${lvl}차`,

    data: options.map((option) => {
      const found = data.find(
        (item) => item.lvl === lvl && item.srvyOption === option,
      );

      return found ? found.rate : 0;
    }),

    backgroundColor: getColor(index, options.length),

    borderRadius: 4,
  }));

  const chartData = {
    labels: options,

    datasets,
  };

  const maxRate = Math.max(...data.map((item) => item.rate));

  const yMax = Math.ceil((maxRate + 10) / 10) * 10;

  const optionsConfig = {
    responsive: true,

    plugins: {
      legend: {
        position: "top",
      },

      tooltip: {
        callbacks: {
          label: (context) => `${context.dataset.label}: ${context.raw}%`,
        },
      },
    },

    scales: {
      y: {
        beginAtZero: true,

        max: yMax,

        ticks: {
          callback: (value) => `${value}%`,
        },
      },
    },
  };

  const tableColumns = [
    {
      header: "선택지",
      key: "srvyOption",
      align: "left",
    },

    ...levels.map((lvl) => {
      const total = data.find((item) => item.lvl === lvl)?.totalCnt ?? 0;

      return {
        header: `${lvl}차 (${total}회)`,

        key: `lvl${lvl}`,

        align: "center",
      };
    }),
  ];

  const tableData = options.map((option) => {
    const row = {
      srvyOption: option,
    };

    levels.forEach((lvl) => {
      const found = data.find(
        (item) => item.lvl === lvl && item.srvyOption === option,
      );

      row[`lvl${lvl}`] = found ? `${found.rate}% (${found.cnt}회)` : "-";
    });

    return row;
  });

  const latestLvl = Math.max(...data.map((item) => item.lvl));

  const previousLvl = latestLvl - 1;

  const latestData = data.filter((item) => item.lvl === latestLvl);

  const previousData = data.filter((item) => item.lvl === previousLvl);

  const topChoice = latestData.reduce(
    (max, cur) => (cur.rate > max.rate ? cur : max),
    latestData[0],
  );

  const prevChoice = previousData.find(
    (item) => item.srvyOption === topChoice.srvyOption,
  );

  const diff = topChoice.rate - (prevChoice?.rate ?? 0);

  return (
    <div className={styles.chart}>
      <h4>{question}</h4>

      <Bar data={chartData} options={optionsConfig} />

      <Table columns={tableColumns} data={tableData} rowKey="srvyOption" />
      <div className="summary-cards">
        <div className="summary-card">
          <span>최다 응답</span>

          <strong>{topChoice.srvyOption}</strong>
        </div>

        <div className="summary-card">
          <span>현재 비율</span>

          <strong>{topChoice.rate}%</strong>
        </div>

        <div className="summary-card">
          <span>변화량</span>

          <strong className={diff >= 0 ? styles.positive : styles.negative}>
            {diff >= 0 ? "+" : ""}
            {diff.toFixed(1)}%
          </strong>
        </div>

        <div className="summary-card">
          <span>추세</span>

          <strong className={diff >= 0 ? styles.positive : styles.negative}>
            {diff > 0 ? "증가 ▲" : diff < 0 ? "감소 ▼" : "유지"}
          </strong>
        </div>
      </div>
    </div>
  );
};

export default ChoiceChart;
