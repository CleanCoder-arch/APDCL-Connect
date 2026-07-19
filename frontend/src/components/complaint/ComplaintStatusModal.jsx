import { useEffect, useState } from "react";

import {
  updateComplaintStatus,
} from "../../api/complaint.api";

const ComplaintStatusModal = ({
  open,
  onClose,
  complaint,
  refreshComplaints,
}) => {
  const [status, setStatus] = useState("OPEN");
  const [remarks, setRemarks] = useState("");
  const [loading, setLoading] = useState(false);

  // Load current complaint status and remarks
  useEffect(() => {
    if (!complaint) return;

    setStatus(
      complaint.status || "OPEN"
    );

    setRemarks(
      complaint.remarks || ""
    );
  }, [complaint]);

  // Update complaint status
  const handleUpdate = async () => {
    if (!complaint?.id) {
      alert("Invalid complaint");
      return;
    }

    if (!status) {
      alert("Please select a status");
      return;
    }

    try {
      setLoading(true);

      await updateComplaintStatus(
        complaint.id,
        status,
        remarks.trim()
      );

      alert(
        "Complaint status updated successfully"
      );

      // Reload admin complaints table
      if (refreshComplaints) {
        await refreshComplaints();
      }

      onClose();
    } catch (err) {
      console.error(
        "Complaint status update error:",
        err
      );

      alert(
        err.response?.data?.message ||
          "Unable to update complaint status"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!open || !complaint) {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.45)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999,
      }}
    >
      <div
        style={{
          width: 550,
          background: "#fff",
          borderRadius: 10,
          padding: 25,
        }}
      >
        <h2>
          Update Complaint Status
        </h2>

        <p>
          {complaint.complaint_number
            ? `Complaint: ${complaint.complaint_number}`
            : complaint.title}
        </p>

        <hr />

        <div
          style={{
            marginTop: 20,
          }}
        >
          <label>
            Status
          </label>

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            disabled={loading}
            style={{
              width: "100%",
              padding: 10,
              marginTop: 10,
            }}
          >
            <option value="OPEN">
              OPEN
            </option>

            <option value="IN_PROGRESS">
              IN PROGRESS
            </option>

            <option value="RESOLVED">
              RESOLVED
            </option>

            <option value="REJECTED">
              REJECTED
            </option>

            <option value="CLOSED">
              CLOSED
            </option>
          </select>
        </div>

        <div
          style={{
            marginTop: 20,
          }}
        >
          <label>
            Remarks
          </label>

          <textarea
            rows={5}
            value={remarks}
            onChange={(e) =>
              setRemarks(e.target.value)
            }
            placeholder="Enter remarks about the status update..."
            disabled={loading}
            style={{
              width: "100%",
              padding: 10,
              marginTop: 10,
              boxSizing: "border-box",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
            marginTop: 25,
          }}
        >
          <button
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            disabled={loading}
            onClick={handleUpdate}
          >
            {loading
              ? "Updating..."
              : "Update Status"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComplaintStatusModal;