const StatsGrid = ({ children }) => {
    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
                gap: "25px",
                marginBottom: "35px",
            }}
        >
            {children}
        </div>
    );
};

export default StatsGrid;