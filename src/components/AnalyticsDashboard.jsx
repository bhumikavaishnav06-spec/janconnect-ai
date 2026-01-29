import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function AnalyticsDashboard() {
  const data =
    JSON.parse(localStorage.getItem("analytics")) || {
      total: 0,
      categories: {}
    };

  const labels = Object.keys(data.categories);
  const values = Object.values(data.categories);

  if (labels.length === 0) {
    return (
      <div style={{ marginTop: 40 }}>
        <h3>📊 Usage Analytics</h3>
        <p style={{ color: "#666" }}>
          No analytics yet. Perform a search to generate insights.
        </p>
      </div>
    );
  }

  const barData = {
    labels,
    datasets: [
      {
        label: "Search Count",
        data: values,
        backgroundColor: "#1e3a8a",
        borderRadius: 8
      }
    ]
  };

  const pieData = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: [
          "#1e3a8a",
          "#2563eb",
          "#3b82f6",
          "#60a5fa",
          "#93c5fd",
          "#bfdbfe"
        ]
      }
    ]
  };

  return (
    <div
      style={{
        marginTop: 40,
        padding: 30,
        background: "#f9fafb",
        borderRadius: 16
      }}
    >
      <h3>📊 Usage Analytics</h3>
      <p>
        <strong>Total Searches:</strong> {data.total}
      </p>

      {/* BAR CHART */}
      <div style={{ maxWidth: 600, marginBottom: 40 }}>
        <Bar
          data={barData}
          options={{
            responsive: true,
            animation: {
              duration: 1200,
              easing: "easeOutBounce"
            },
            plugins: {
              legend: { display: false }
            }
          }}
        />
      </div>

      {/* PIE CHART */}
      <div style={{ maxWidth: 400 }}>
        <Pie
          data={pieData}
          options={{
            responsive: true,
            animation: {
              duration: 1200
            }
          }}
        />
      </div>
    </div>
  );
}
