import { useEffect, useState } from "react";

import {
  createDesignation,
  updateDesignation,
} from "../../api/designation.api";

const DesignationModal = ({
  open,
  onClose,
  designation,
  refreshDesignations,
}) => {
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    designationName: "",
  });

  useEffect(() => {
    if (!designation) {
      setForm({
        designationName: "",
      });
      return;
    }

    setForm({
      designationName: designation.designation_name,
    });
  }, [designation]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setSaving(true);

      if (designation) {
        await updateDesignation(designation.id, form);
      } else {
        await createDesignation(form);
      }

      alert(
        designation
          ? "Designation updated successfully"
          : "Designation created successfully"
      );

      await refreshDesignations();

      setForm({
        designationName: "",
      });

      onClose();

    } catch (err) {

      console.error(err);

      alert(
        err.response?.data?.message ||
        "Unable to save designation"
      );

    } finally {

      setSaving(false);

    }
  };

  if (!open) return null;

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
          width: 450,
          background: "#fff",
          borderRadius: 12,
          padding: 25,
        }}
      >
        <h2>
          {designation
            ? "Edit Designation"
            : "Add Designation"}
        </h2>

        <hr />

        <div
          style={{
            display: "grid",
            gap: 15,
            marginTop: 20,
          }}
        >
          <input
            name="designationName"
            value={form.designationName}
            onChange={handleChange}
            placeholder="Designation Name"
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: 25,
            gap: 10,
          }}
        >
          <button
            onClick={() => {
              setForm({
                designationName: "",
              });

              onClose();
            }}
          >
            Cancel
          </button>

          <button
            disabled={saving}
            onClick={handleSubmit}
          >
            {saving
              ? "Saving..."
              : designation
              ? "Update Designation"
              : "Save Designation"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DesignationModal;