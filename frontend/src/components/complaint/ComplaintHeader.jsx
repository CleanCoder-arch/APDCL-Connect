const ComplaintHeader = ({ onAddComplaint }) => {
    return (
        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 25,
            }}
        >
            <div>
                <h1
                    style={{
                        margin: 0,
                    }}
                >
                    Complaint Management
                </h1>

                <p
                    style={{
                        marginTop: 5,
                        color: "#666",
                    }}
                >
                    Manage employee complaints and track their status.
                </p>
            </div>

            <button
                onClick={onAddComplaint}
                style={{
                    padding: "10px 20px",
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    cursor: "pointer",
                    fontWeight: "bold",
                }}
            >
                + Raise Complaint
            </button>
        </div>
    );
};

export default ComplaintHeader;