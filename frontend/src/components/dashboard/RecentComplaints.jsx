const RecentComplaints = ({ complaints }) => {

    if (!complaints || complaints.length === 0) {
        return null;
    }

    return (

        <div
            style={{
                marginTop: 30,
                background: "#fff",
                borderRadius: 12,
                padding: 24,
                boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
            }}
        >

            <h2
                style={{
                    marginBottom: 20,
                    color: "#1e293b"
                }}
            >
                Recent Complaints
            </h2>

            <table
                style={{
                    width: "100%",
                    borderCollapse: "collapse"
                }}
            >

                <thead>

                    <tr>

                        <th align="left">Complaint No</th>

                        <th align="left">Title</th>

                        <th align="left">Raised By</th>

                        <th align="left">Priority</th>

                        <th align="left">Status</th>

                    </tr>

                </thead>

                <tbody>

                    {complaints.map((complaint) => (

                        <tr key={complaint.id}>

                            <td>{complaint.complaint_number}</td>

                            <td>{complaint.title}</td>

                            <td>
                                {complaint.employees?.full_name || "-"}
                            </td>

                            <td>

                                <span
                                    style={{
                                        color:
                                            complaint.priority === "HIGH"
                                                ? "#EF4444"
                                                : complaint.priority === "MEDIUM"
                                                ? "#F59E0B"
                                                : "#10B981",
                                        fontWeight: 600
                                    }}
                                >
                                    {complaint.priority}
                                </span>

                            </td>

                            <td>

                                <span
                                    style={{
                                        color:
                                            complaint.status === "RESOLVED"
                                                ? "#10B981"
                                                : complaint.status === "IN_PROGRESS"
                                                ? "#3B82F6"
                                                : complaint.status === "OPEN"
                                                ? "#F59E0B"
                                                : "#6B7280",
                                        fontWeight: 600
                                    }}
                                >
                                    {complaint.status}
                                </span>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

};

export default RecentComplaints;