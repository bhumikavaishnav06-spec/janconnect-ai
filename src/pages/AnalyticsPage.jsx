import AnalyticsDashboard from "../components/AnalyticsDashboard";

export default function AnalyticsPage() {
  return (
    <div style={{ padding: "40px", maxWidth: 1000, margin: "auto" }}>
      <h2 style={{ marginBottom: 20 }}>📊 Platform Analytics</h2>
      <AnalyticsDashboard />
    </div>
  );
}
