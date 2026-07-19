const ComplaintTable = ({ complaints, onView, onAssign, onStatus }) => {
  if (!complaints.length) {
    return (
      <div
        style={{
          padding: 40,
          textAlign: "center",
          border: "1px solid #ddd",
          borderRadius: 8,
          marginTop: 20,
          background: "#fafafa",
        }}
      >
        <h3>No Complaints Found</h3>
        <p>No complaint records are available.</p>
      </div>
    );
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "LOW":
        return "#16a34a";

      case "MEDIUM":
        return "#f59e0b";

      case "HIGH":
        return "#ef4444";

      case "CRITICAL":
        return "#991b1b";

      default:
        return "#6b7280";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "PENDING":
        return "#f59e0b";

      case "ASSIGNED":
        return "#2563eb";

      case "IN_PROGRESS":
        return "#7c3aed";

      case "RESOLVED":
        return "#16a34a";

      case "REJECTED":
        return "#dc2626";

      default:
        return "#6b7280";
    }
  };

  console.log("ComplaintTable received:", complaints);

  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        marginTop: 20,
        background: "#fff",
      }}
    >
      <thead>
        <tr
          style={{
            background: "#f8fafc",
          }}
        >
          <th style={thStyle}>Complaint No.</th>
          <th style={thStyle}>Title</th>
          <th style={thStyle}>Employee</th>
          <th style={thStyle}>Department</th>
          <th style={thStyle}>Category</th>
          <th style={thStyle}>Assigned To</th>
          <th style={thStyle}>Priority</th>
          <th style={thStyle}>Status</th>
          <th style={thStyle}>Created</th>
          <th style={thStyle}>Actions</th>
        </tr>
      </thead>

      <tbody>
        {complaints.map((complaint) => (
          <tr key={complaint.id}>
            <td style={tdStyle}>{complaint.complaint_number}</td>

            <td style={tdStyle}>{complaint.title}</td>

            <td style={tdStyle}>{complaint.employees?.full_name || "-"}</td>

            <td style={tdStyle}>
              {complaint.departments?.department_name || "-"}
            </td>

            <td style={tdStyle}>
              {complaint.complaint_categories?.category_name || "-"}
            </td>

            <td style={tdStyle}>
              {complaint.assigned_employee?.full_name || "Unassigned"}
            </td>

            <td style={tdStyle}>
              <span
                style={{
                  background: getPriorityColor(complaint.priority),
                  color: "#fff",
                  padding: "4px 10px",
                  borderRadius: 20,
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {complaint.priority}
              </span>
            </td>

            <td style={tdStyle}>
              <span
                style={{
                  background: getStatusColor(complaint.status),
                  color: "#fff",
                  padding: "4px 10px",
                  borderRadius: 20,
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {complaint.status}
              </span>
            </td>

            <td style={tdStyle}>
              {new Date(complaint.created_at).toLocaleDateString()}
            </td>

            <td style={tdStyle}>
              <button style={viewButton} onClick={() => onView(complaint)}>
                View
              </button>

              <button style={assignButton} onClick={() => onAssign(complaint)}>
                Assign
              </button>

              <button style={statusButton} onClick={() => onStatus(complaint)}>
                Status
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

const thStyle = {
  border: "1px solid #e5e7eb",
  padding: 12,
  textAlign: "left",
  fontWeight: 600,
};

const tdStyle = {
  border: "1px solid #e5e7eb",
  padding: 12,
};

const buttonStyle = {
  border: "none",
  color: "#fff",
  padding: "7px 12px",
  borderRadius: 5,
  cursor: "pointer",
  fontSize: 13,
  fontWeight: 500,
};

const viewButton = {
  ...buttonStyle,
  background: "#2563eb",
};

const assignButton = {
  ...buttonStyle,
  background: "#16a34a",
  marginLeft: 8,
};

const statusButton = {
  ...buttonStyle,
  background: "#f59e0b",
  marginLeft: 8,
};

export default ComplaintTable;
