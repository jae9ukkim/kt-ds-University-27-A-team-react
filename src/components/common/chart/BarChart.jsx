import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// 필수 컴포넌트 등록
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

// 차트 색상 팔레트
const CHART_COLORS = ["#4dabf7", "#74c0fc", "#ced4da", "#ff8787", "#fa5252"];

const BarChart = ({ labels, label, chartData }) => {
  // 공통 옵션 설정 (테마, 폰트 등)
  const options = {
    // 반응형 크기 조절
    responsive: true,

    // 차트 가로세로 비율 유지 설정. false는 부모 태그 높이에 맞춤
    maintainAspectRatio: false,

    // 차트 캔버스 안쪽 padding
    // padding : ,

    // 부가기능(플러그인)
    plugins: {
      legend: {
        display: false,
        position: "top", // 범례 위치 설정
        labels: { boxWidth: 12, usePointStyle: true }, // 폰트 크기나 포인트 스타일(원형, 사각형 등) 변경
      },
      tooltip: {
        // enabled: // 마우스 오버 시 정보를 보여줄지 설정
        // backgroundColor: // 툴팁 배경색
        // callbacks: // 툴팁에 표시될 텍스트를 커스텀 할 때 사용
        padding: 10,
        cornerRadius: 4,
      },
      // title: { display: , text:  }, // 제목 텍스트와 폰트 설정
    },

    // 축
    scales: {
      x: {
        grid: { display: false }, // x축 격자 제거 (깔끔함)
      },
      y: {
        beginAtZero: true,
        // ticks: {
        //   callback: (value) => value.toLocaleString() + "원", // 천단위 콤마와 단위 추가
        // },
      },
    },
  };

  const data = {
    labels: labels,
    datasets: [
      {
        label: label,
        data: chartData,
        backgroundColor: CHART_COLORS,
        borderColor: "rgb(54, 162, 235)",
        borderWidth: 1,
      },
    ],
  };

  return (
    <div style={{ height: "400px", width: "100%" }}>
      <Bar options={options} data={data} />
    </div>
  );
};

export default BarChart;
