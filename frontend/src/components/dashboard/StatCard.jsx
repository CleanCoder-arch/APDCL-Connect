const StatCard = ({ title, value, color }) => {
    return (
        <div
            style={{
                background: "#fff",
                borderRadius: "18px",
                padding: "24px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                borderTop: `4px solid ${color}`,
                transition: "0.3s",
            }}
        >
            <h3
                style={{
                    color: "#64748B",
                    fontSize: "20px",
                    marginBottom: "18px",
                    fontWeight: 600,
                }}
            >
                {title}
            </h3>

            <h1
                style={{
                    fontSize: "48px",
                    color: "#1E293B",
                    margin: 0,
                    fontWeight: 700,
                }}
            >
                {value}
            </h1>
        </div>
    );
};

export default StatCard;