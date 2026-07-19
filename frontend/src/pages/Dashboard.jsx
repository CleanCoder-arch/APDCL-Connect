import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardCards from "../components/dashboard/DashboardCards";
import DashboardCharts from "../components/dashboard/DashboardCharts";
import RecentEmployees from "../components/dashboard/RecentEmployees";
import RecentComplaints from "../components/dashboard/RecentComplaints";
import useDashboard from "../hooks/useDashboard";

const Dashboard = () => {
    const { dashboard, loading, error } = useDashboard();

    if (loading) {
        return <h2>Loading Dashboard...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    if (!dashboard) {
        return <h2>No Dashboard Data</h2>;
    }

    const employees = dashboard.employees ?? {};
    const departments = dashboard.departments ?? {};
    const roles = dashboard.roles ?? {};
    const complaints = dashboard.complaints ?? {};

    const statistics = complaints.statistics ?? {
        total: 0,
        open: 0,
        assigned: 0,
        inProgress: 0,
        resolved: 0,
        closed: 0
    };

    const priorityStatistics = complaints.priorityStatistics ?? {
        HIGH: 0,
        MEDIUM: 0,
        LOW: 0
    };

    console.log("Dashboard Data", dashboard);

    return (
        <>
            <DashboardHeader />

            <DashboardCards
                statistics={{
                    totalEmployees: employees.statistics?.total ?? 0,
                    totalDepartments: departments.statistics?.total ?? 0,
                    totalRoles: roles.statistics?.total ?? 0,
                    totalComplaints: statistics.total,
                    open: statistics.open,
                    assigned: statistics.assigned,
                    inProgress: statistics.inProgress,
                    resolved: statistics.resolved,
                    closed: statistics.closed
                }}
            />

            <DashboardCharts
                statistics={statistics}
                priorityStatistics={priorityStatistics}
            />

            <RecentEmployees
                employees={employees.recent ?? []}
            />

            <RecentComplaints
                complaints={complaints.recent ?? []}
            />
        </>
    );
};

export default Dashboard;