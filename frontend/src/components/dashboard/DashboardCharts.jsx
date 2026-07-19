import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
    BarChart,
    Bar,
    CartesianGrid,
    XAxis,
    YAxis
} from "recharts";

const DashboardCharts = ({
    statistics = {},
    priorityStatistics = {}
}) => {

    const {
        open = 0,
        assigned = 0,
        inProgress = 0,
        resolved = 0,
        closed = 0
    } = statistics || {};

    const {
        HIGH = 0,
        MEDIUM = 0,
        LOW = 0
    } = priorityStatistics || {};

    const statusData = [
        { name: "Open", value: open },
        { name: "Assigned", value: assigned },
        { name: "In Progress", value: inProgress },
        { name: "Resolved", value: resolved },
        { name: "Closed", value: closed }
    ];

    const priorityData = [
        { name: "High", value: HIGH },
        { name: "Medium", value: MEDIUM },
        { name: "Low", value: LOW }
    ];

    const COLORS = [
        "#f59e0b",
        "#3b82f6",
        "#8b5cf6",
        "#10b981",
        "#ef4444"
    ];

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 20,
                marginTop: 30
            }}
        >
            {/* Status Chart */}
            <div
                style={{
                    background: "#fff",
                    borderRadius: 12,
                    padding: 20,
                    boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
                }}
            >
                <h3>Complaint Status</h3>

                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={statusData}
                            dataKey="value"
                            nameKey="name"
                            outerRadius={100}
                            label
                        >
                            {statusData.map((entry, index) => (
                                <Cell
                                    key={index}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>

                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* Priority Chart */}
            <div
                style={{
                    background: "#fff",
                    borderRadius: 12,
                    padding: 20,
                    boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
                }}
            >
                <h3>Complaint Priority</h3>

                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={priorityData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default DashboardCharts;