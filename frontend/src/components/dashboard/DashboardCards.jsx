import StatCard from "./StatCard";
import StatsGrid from "./StatsGrid";

const DashboardCards = ({ statistics }) => {

    if (!statistics) return null;

    return (

        <StatsGrid>

            <StatCard
                title="Employees"
                value={statistics.totalEmployees}
                color="#2563EB"
            />

            <StatCard
                title="Departments"
                value={statistics.totalDepartments}
                color="#10B981"
            />

            <StatCard
                title="Roles"
                value={statistics.totalRoles}
                color="#F59E0B"
            />

            <StatCard
                title="Complaints"
                value={statistics.totalComplaints}
                color="#EF4444"
            />

        </StatsGrid>

    );

};

export default DashboardCards;