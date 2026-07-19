import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getComplaintById } from "../api/complaint.api";

const ComplaintDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadComplaint = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getComplaintById(id);

        setComplaint(response.data.data);
      } catch (err) {
        console.error("Failed to load complaint:", err);

        setError(
          err.response?.data?.message || "Failed to load complaint details",
        );
      } finally {
        setLoading(false);
      }
    };

    loadComplaint();
  }, [id]);

  const getStatusStyle = (status) => {
    switch (status) {
      case "OPEN":
        return {
          background: "#dbeafe",
          color: "#2563eb",
        };

      case "IN_PROGRESS":
        return {
          background: "#fef3c7",
          color: "#d97706",
        };

      case "RESOLVED":
        return {
          background: "#dcfce7",
          color: "#16a34a",
        };

      case "REJECTED":
        return {
          background: "#fee2e2",
          color: "#dc2626",
        };

      case "CLOSED":
        return {
          background: "#e2e8f0",
          color: "#475569",
        };

      default:
        return {
          background: "#f1f5f9",
          color: "#475569",
        };
    }
  };

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case "LOW":
        return { color: "#16a34a" };

      case "MEDIUM":
        return { color: "#d97706" };

      case "HIGH":
        return { color: "#ea580c" };

      case "CRITICAL":
        return { color: "#dc2626" };

      default:
        return { color: "#475569" };
    }
  };

  if (loading) {
    return (
      <div>
        <h2>Loading complaint...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h2>Unable to load complaint</h2>

        <p style={{ color: "#dc2626" }}>{error}</p>

        <button onClick={() => navigate("/employee/complaints")}>
          Back to My Complaints
        </button>
      </div>
    );
  }

  if (!complaint) {
    return (
      <div>
        <h2>Complaint not found</h2>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <div>
          <h1
            style={{
              color: "#1e293b",
              marginBottom: "8px",
            }}
          >
            Complaint Details
          </h1>

          <p
            style={{
              color: "#64748b",
            }}
          >
            View complete information about your complaint.
          </p>
        </div>

        <button
          onClick={() => navigate("/employee/complaints")}
          style={{
            background: "#ffffff",
            border: "1px solid #cbd5e1",
            padding: "10px 18px",
            borderRadius: "8px",
            cursor: "pointer",
            color: "#334155",
          }}
        >
          ← Back
        </button>
      </div>

      {/* Complaint Card */}

      <div
        style={{
          background: "#ffffff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
          maxWidth: "1000px",
        }}
      >
        {/* Complaint Number */}

        <p
          style={{
            color: "#64748b",
            marginBottom: "8px",
          }}
        >
          Complaint Number
        </p>

        <h3
          style={{
            color: "#2563eb",
            marginBottom: "20px",
          }}
        >
          {complaint.complaint_number || "N/A"}
        </h3>

        {/* Title */}

        <h2
          style={{
            color: "#1e293b",
            marginBottom: "25px",
          }}
        >
          {complaint.title}
        </h2>

        {/* Status and Priority */}

        <div
          style={{
            display: "flex",
            gap: "40px",
            marginBottom: "25px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <p
              style={{
                color: "#64748b",
                marginBottom: "8px",
              }}
            >
              Status
            </p>

            <span
              style={{
                ...getStatusStyle(complaint.status),
                padding: "7px 12px",
                borderRadius: "20px",
                fontWeight: "600",
                fontSize: "13px",
              }}
            >
              {complaint.status}
            </span>
          </div>

          <div>
            <p
              style={{
                color: "#64748b",
                marginBottom: "8px",
              }}
            >
              Priority
            </p>

            <strong style={getPriorityStyle(complaint.priority)}>
              {complaint.priority}
            </strong>
          </div>
        </div>

        <hr
          style={{
            border: "none",
            borderTop: "1px solid #e2e8f0",
            margin: "25px 0",
          }}
        />

        {/* Department & Category */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "25px",
            marginBottom: "30px",
          }}
        >
          <div>
            <p style={{ color: "#64748b" }}>Department</p>

            <strong>{complaint.departments?.department_name || "N/A"}</strong>
          </div>

          <div>
            <p style={{ color: "#64748b" }}>Category</p>

            <strong>
              {complaint.complaint_categories?.category_name || "N/A"}
            </strong>
          </div>

          <div>
            <p style={{ color: "#64748b" }}>Assigned To</p>

            <strong>
              {complaint.assigned_employee?.full_name || "Not Assigned"}
            </strong>
          </div>

          <div>
            <p style={{ color: "#64748b" }}>Created On</p>

            <strong>
              {complaint.created_at
                ? new Date(complaint.created_at).toLocaleString()
                : "N/A"}
            </strong>
          </div>
        </div>

        {/* Description */}

        <div
          style={{
            marginBottom: "25px",
          }}
        >
          <p
            style={{
              color: "#64748b",
              marginBottom: "8px",
            }}
          >
            Description
          </p>

          <div
            style={{
              background: "#f8fafc",
              padding: "18px",
              borderRadius: "8px",
              color: "#334155",
              lineHeight: "1.6",
            }}
          >
            {complaint.description || "N/A"}
          </div>
        </div>

        {/* Additional Remarks */}

        <div
          style={{
            marginBottom: "25px",
          }}
        >
          <p
            style={{
              color: "#64748b",
              marginBottom: "8px",
            }}
          >
            Additional Remarks
          </p>

          <div
            style={{
              background: "#f8fafc",
              padding: "18px",
              borderRadius: "8px",
              color: "#334155",
              lineHeight: "1.6",
            }}
          >
            {complaint.remarks || "No additional remarks provided."}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetails;
