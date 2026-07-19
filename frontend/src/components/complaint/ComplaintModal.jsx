import {
  FaUser,
  FaBuilding,
  FaTools,
  FaCalendarAlt,
  FaClipboardList,
  FaTag,
  FaFlag,
  FaPaperclip,
  FaCommentDots,
} from "react-icons/fa";

const ComplaintModal = ({
  open,
  onClose,
  complaint,
}) => {
  if (!open || !complaint) return null;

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
      case "OPEN":
        return "#6b7280";

      case "ASSIGNED":
        return "#2563eb";

      case "IN_PROGRESS":
        return "#7c3aed";

      case "RESOLVED":
        return "#16a34a";

      case "REJECTED":
        return "#dc2626";

      case "CLOSED":
        return "#111827";

      default:
        return "#6b7280";
    }
  };

  const InfoRow = ({ icon, label, value }) => (
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          color: "#2563eb",
          marginTop: 3,
          fontSize: 18,
        }}
      >
        {icon}
      </div>

      <div>
        <div
          style={{
            fontSize: 13,
            color: "#6b7280",
            marginBottom: 4,
          }}
        >
          {label}
        </div>

        <div
          style={{
            fontWeight: 600,
            color: "#111827",
            lineHeight: 1.5,
          }}
        >
          {value}
        </div>
      </div>
    </div>
  );

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.55)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          width: 900,
          maxWidth: "95%",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#fff",
          borderRadius: 14,
          boxShadow: "0 15px 35px rgba(0,0,0,.25)",
        }}
      >
        {/* Header */}

        <div
          style={{
            padding: "25px 30px",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          <h2
            style={{
              margin: 0,
              color: "#1e3a8a",
            }}
          >
            Complaint Details
          </h2>

          <p
            style={{
              marginTop: 8,
              color: "#6b7280",
            }}
          >
            Complaint #{complaint.complaint_number}
          </p>
        </div>

        <div style={{ padding: 30 }}>
          {/* Title */}

          <div style={{ marginBottom: 25 }}>
            <h3
              style={{
                marginBottom: 10,
                color: "#111827",
              }}
            >
              {complaint.title}
            </h3>

            <div
              style={{
                color: "#4b5563",
                lineHeight: 1.7,
              }}
            >
              {complaint.description}
            </div>
          </div>

          {/* Badges */}

          <div
            style={{
              display: "flex",
              gap: 12,
              marginBottom: 30,
            }}
          >
            <span
              style={{
                background: getPriorityColor(
                  complaint.priority
                ),
                color: "#fff",
                padding: "8px 18px",
                borderRadius: 25,
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              {complaint.priority}
            </span>

            <span
              style={{
                background: getStatusColor(
                  complaint.status
                ),
                color: "#fff",
                padding: "8px 18px",
                borderRadius: 25,
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              {complaint.status}
            </span>
          </div>

          {/* Information */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 25,
            }}
          >
            <InfoRow
              icon={<FaUser />}
              label="Raised By"
              value={`${complaint.employees?.full_name || "-"} (${complaint.employees?.employee_code || "-"})`}
            />

            <InfoRow
              icon={<FaUser />}
              label="Assigned Engineer"
              value={
                complaint.assigned_employee
                  ? `${complaint.assigned_employee.full_name} (${complaint.assigned_employee.employee_code})`
                  : "Not Assigned"
              }
            />

            <InfoRow
              icon={<FaBuilding />}
              label="Department"
              value={
                complaint.departments?.department_name ||
                "-"
              }
            />

            <InfoRow
              icon={<FaTools />}
              label="Category"
              value={
                complaint.complaint_categories
                  ?.category_name || "-"
              }
            />

            <InfoRow
              icon={<FaFlag />}
              label="Priority"
              value={complaint.priority}
            />

            <InfoRow
              icon={<FaTag />}
              label="Status"
              value={complaint.status}
            />

            <InfoRow
              icon={<FaCalendarAlt />}
              label="Created"
              value={new Date(
                complaint.created_at
              ).toLocaleString()}
            />

            <InfoRow
              icon={<FaCalendarAlt />}
              label="Updated"
              value={
                complaint.updated_at
                  ? new Date(
                      complaint.updated_at
                    ).toLocaleString()
                  : "-"
              }
            />

            <InfoRow
              icon={<FaCalendarAlt />}
              label="Closed"
              value={
                complaint.closed_at
                  ? new Date(
                      complaint.closed_at
                    ).toLocaleString()
                  : "-"
              }
            />

            <InfoRow
              icon={<FaCommentDots />}
              label="Remarks"
              value={
                complaint.remarks ||
                "No remarks available"
              }
            />
          </div>

          {/* Attachment */}

          <div
            style={{
              marginTop: 35,
              padding: 20,
              background: "#f8fafc",
              borderRadius: 10,
            }}
          >
            <h4
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginTop: 0,
              }}
            >
              <FaPaperclip />

              Attachment
            </h4>

            {complaint.attachment_url ? (
              <a
                href={complaint.attachment_url}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#2563eb",
                  fontWeight: 600,
                }}
              >
                View Attachment
              </a>
            ) : (
              <span
                style={{
                  color: "#6b7280",
                }}
              >
                No attachment uploaded
              </span>
            )}
          </div>

          {/* Footer */}

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: 35,
            }}
          >
            <button
              onClick={onClose}
              style={{
                background: "#374151",
                color: "#fff",
                border: "none",
                padding: "12px 24px",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintModal;