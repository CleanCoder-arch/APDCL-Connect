import DashboardCards from "../components/dashboard/DashboardCards";
import AnalyticsCharts from "../components/analytics/AnalyticsCharts";

import useAnalytics from "../hooks/useAnalytics";

const Analytics = () => {
  const {
    stats,
    statusChart,
    priorityChart,
    monthlyChart,
    loading,
    error,
  } = useAnalytics();

  if (loading) {
    return <h2>Loading Analytics...</h2>;
  }

  if (error) {
    return (
      <div>
        <h1>Analytics</h1>
        <p style={{ color: "red" }}>
          {error}
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1
        style={{
          marginBottom: "30px",
        }}
      >
        Analytics
      </h1>

      {stats && (
        <DashboardCards
          statistics={{
            totalEmployees:
              stats.employees?.statistics?.total || 0,

            totalDepartments:
              stats.departments?.statistics?.total || 0,

            totalRoles:
              stats.roles?.statistics?.total || 0,

            totalComplaints:
              stats.complaints?.statistics?.total || 0,

            open:
              stats.complaints?.statistics?.open || 0,

            assigned:
              stats.complaints?.statistics?.assigned || 0,

            inProgress:
              stats.complaints?.statistics?.inProgress || 0,

            resolved:
              stats.complaints?.statistics?.resolved || 0,

            closed:
              stats.complaints?.statistics?.closed || 0,
          }}
        />
      )}

      <AnalyticsCharts
        statusData={statusChart || []}
        priorityData={priorityChart || []}
        monthlyData={monthlyChart || []}
      />
    </div>
  );
};

export default Analytics;