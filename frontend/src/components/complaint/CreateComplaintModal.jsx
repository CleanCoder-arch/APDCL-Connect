import { useState } from "react";

import ComplaintForm from "./ComplaintForm";
import { createComplaint } from "../../api/complaint.api";

const initialForm = {
  title: "",
  description: "",
  departmentId: "",
  categoryId: "",
  priority: "MEDIUM",
};

const CreateComplaintModal = ({
  open,
  onClose,
  refreshComplaints,
}) => {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const resetForm = () => {
    setFormData(initialForm);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async () => {
    if (
      !formData.title ||
      !formData.description ||
      !formData.departmentId ||
      !formData.categoryId
    ) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);

      await createComplaint(formData);

      alert("Complaint raised successfully.");

      await refreshComplaints();

      handleClose();
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
          "Unable to create complaint."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2>Raise Complaint</h2>

        <ComplaintForm
          formData={formData}
          setFormData={setFormData}
          disabled={loading}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
            marginTop: 25,
          }}
        >
          <button
            onClick={handleClose}
            disabled={loading}
            style={cancelButton}
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={saveButton}
          >
            {loading
              ? "Creating..."
              : "Raise Complaint"}
          </button>
        </div>
      </div>
    </div>
  );
};

const overlayStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
};

const modalStyle = {
  width: 650,
  maxWidth: "95%",
  background: "#fff",
  borderRadius: 10,
  padding: 30,
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
};

const cancelButton = {
  padding: "10px 18px",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
  background: "#6b7280",
  color: "#fff",
};

const saveButton = {
  padding: "10px 18px",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
  background: "#2563eb",
  color: "#fff",
  fontWeight: 600,
};

export default CreateComplaintModal;