import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, Filler, Tooltip
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

export default function ActivityChart({ data = [] }) {
  const chartData = {
    labels: data.map(item => new Date(`${item.date}T00:00:00`).getDate()),
    datasets: [{
      label: "События",
      data: data.map(item => item.count),
      borderColor: "#9B8CFF",
      backgroundColor: "rgba(139,124,255,0.12)",
      fill: true,
      tension: 0.4,
      pointRadius: 2,
      pointHoverRadius: 5,
      borderWidth: 2
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1E293B",
        titleColor: "#FFFFFF",
        bodyColor: "#CBD5E1",
        padding: 12
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: "#64748B" } },
      y: {
        beginAtZero: true,
        ticks: { precision: 0, color: "#64748B" },
        grid: { color: "rgba(255,255,255,0.05)" }
      }
    }
  };

  return (
    <section className="panel">
      <div className="mb-6">
        <h2 className="section-title">Активность по дням</h2>
        <p className="mt-1 text-xs text-slate-500">Публичные события за текущий месяц</p>
      </div>
      <div className="h-64"><Line data={chartData} options={options} /></div>
    </section>
  );
}