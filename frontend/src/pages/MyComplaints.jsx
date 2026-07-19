import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyComplaints } from "../api/complaint.api";

const MyComplaints = () => {
  const navigate = useNavigate();

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadComplaints = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getMyComplaints();

        console.log("My complaints response:", response.data);

        // Handles either:
        // data: [...]
        // OR data: { complaints: [...] }
        const complaintData =
          response.data?.data?.complaints || response.data?.data || [];

        setComplaints(Array.isArray(complaintData) ? complaintData : []);
      } catch (err) {
        console.error("Failed to load complaints:", err);

        setError(
          err.response?.data?.message || "Failed to load your complaints.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadComplaints();
  }, []);

  const getStatusStyle = (status) => {
    const styles = {
      OPEN: {
        background: "#dbeafe",
        color: "#1d4ed8",
      },
      PENDING: {
        background: "#fef3c7",
        color: "#92400e",
      },
      ASSIGNED: {
        background: "#e0e7ff",
        color: "#4338ca",
      },
      IN_PROGRESS: {
        background: "#fef3c7",
        color: "#b45309",
      },
      RESOLVED: {
        background: "#dcfce7",
        color: "#15803d",
      },
      REJECTED: {
        background: "#fee2e2",
        color: "#b91c1c",
      },
      CLOSED: {
        background: "#e2e8f0",
        color: "#475569",
      },
    };

    return (
      styles[status] || {
        background: "#f1f5f9",
        color: "#475569",
      }
    );
  };

  const getPriorityStyle = (priority) => {
    const styles = {
      LOW: {
        color: "#15803d",
      },
      MEDIUM: {
        color: "#ca8a04",
      },
      HIGH: {
        color: "#ea580c",
      },
      CRITICAL: {
        color: "#dc2626",
      },
    };

    return styles[priority] || {};
  };

  if (loading) {
    return (
      <div>
        <h1>My Complaints</h1>
        <p>Loading your complaints...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <div>
          <h1
            style={{
              color: "#1e293b",
              marginBottom: "8px",
            }}
          >
            My Complaints
          </h1>

          <p
            style={{
              color: "#64748b",
              margin: 0,
            }}
          >
            View and track all complaints raised by you.
          </p>
        </div>

        <button
          onClick={() => navigate("/employee/complaints/new")}
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "12px 20px",
            cursor: "pointer",
            fontSize: "15px",
            fontWeight: "600",
          }}
        >
          + Raise Complaint
        </button>
      </div>

      {/* Error */}

      {error && (
        <div
          style={{
            padding: "15px",
            background: "#fee2e2",
            color: "#b91c1c",
            borderRadius: "8px",
            marginBottom: "20px",
          }}
        >
          {error}
        </div>
      )}

      {/* Empty State */}

      {!error && complaints.length === 0 && (
        <div
          style={{
            background: "white",
            padding: "50px",
            borderRadius: "12px",
            textAlign: "center",
          }}
        >
          <h2>No complaints found</h2>

          <p
            style={{
              color: "#64748b",
            }}
          >
            You haven't raised any complaints yet.
          </p>

          <button
            onClick={() => navigate("/employee/complaints/new")}
            style={{
              marginTop: "15px",
              padding: "12px 20px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Raise Your First Complaint
          </button>
        </div>
      )}

      {/* Complaints Table */}

      {complaints.length > 0 && (
        <div
          style={{
            background: "white",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              overflowX: "auto",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "#f8fafc",
                    textAlign: "left",
                  }}
                >
                  <th style={tableHeader}>Title</th>

                  <th style={tableHeader}>Department</th>

                  <th style={tableHeader}>Category</th>

                  <th style={tableHeader}>Priority</th>

                  <th style={tableHeader}>Status</th>

                  <th style={tableHeader}>Created</th>

                  <th style={tableHeader}>Action</th>
                </tr>
              </thead>

              <tbody>
                {complaints.map((complaint) => (
                  <tr
                    key={complaint.id}
                    style={{
                      borderTop: "1px solid #e2e8f0",
                    }}
                  >
                    {/* Complaint Title */}
                    <td style={tableCell}>
                      <strong>{complaint.title || "N/A"}</strong>
                    </td>

                    {/* Department */}
                    <td style={tableCell}>
                      {complaint.departments?.department_name ||
                        complaint.department_name ||
                        "N/A"}
                    </td>

                    {/* Complaint Category */}
                    <td style={tableCell}>
                      {complaint.complaint_categories?.category_name ||
                        complaint.category_name ||
                        "N/A"}
                    </td>

                    {/* Priority */}
                    <td style={tableCell}>
                      <span
                        style={{
                          fontWeight: "600",
                          ...getPriorityStyle(complaint.priority),
                        }}
                      >
                        {complaint.priority || "N/A"}
                      </span>
                    </td>

                    {/* Status */}
                    <td style={tableCell}>
                      <span
                        style={{
                          ...getStatusStyle(complaint.status),
                          padding: "6px 10px",
                          borderRadius: "20px",
                          fontSize: "12px",
                          fontWeight: "600",
                        }}
                      >
                        {complaint.status || "N/A"}
                      </span>
                    </td>

                    {/* Created Date */}
                    <td style={tableCell}>
                      {complaint.created_at
                        ? new Date(complaint.created_at).toLocaleDateString()
                        : "N/A"}
                    </td>

                    {/* Action */}
                    <td style={tableCell}>
                      <button
                        onClick={() =>
                          navigate(`/employee/complaints/${complaint.id}`)
                        }
                        style={{
                          border: "1px solid #2563eb",
                          background: "white",
                          color: "#2563eb",
                          padding: "7px 12px",
                          borderRadius: "6px",
                          cursor: "pointer",
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

const tableHeader = {
  padding: "16px",
  color: "#475569",
  fontSize: "14px",
};

const tableCell = {
  padding: "16px",
  color: "#334155",
  fontSize: "14px",
};

export default MyComplaints;
