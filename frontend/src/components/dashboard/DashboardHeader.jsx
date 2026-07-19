const DashboardHeader = () => {
    return (
        <div style={{ marginBottom: 30 }}>
            <h1
                style={{
                    fontSize: 34,
                    fontWeight: 700,
                    color: "#1E293B",
                    marginBottom: 8,
                }}
            >
                Dashboard
            </h1>

            <p
                style={{
                    color: "#64748B",
                    fontSize: 16,
                }}
            >
                Welcome to APDCL Connect Administration Panel.
            </p>
        </div>
    );
};

export default DashboardHeader;