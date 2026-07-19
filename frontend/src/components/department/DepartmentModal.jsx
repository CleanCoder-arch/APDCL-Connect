import { useEffect, useState } from "react";

import { createDepartment, updateDepartment } from "../../api/department.api";

const DepartmentModal = ({ open, onClose, department, refreshDepartments }) => {
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    departmentName: "",
  });

  useEffect(() => {
    if (!department) {
      setForm({
        departmentName: "",
      });
      return;
    }

    setForm({
      departmentName: department.department_name,
    });
  }, [department]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setSaving(true);

      if (department) {
        await updateDepartment(department.id, form);
      } else {
        await createDepartment(form);
      }

      alert(
        department
          ? "Department updated successfully"
          : "Department created successfully",
      );

      await refreshDepartments();

      setForm({
        departmentName: "",
      });

      onClose();
    } catch (err) {
      console.error(err);

      alert(err.response?.data?.message || "Unable to save department");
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
        <h2>{department ? "Edit Department" : "Add Department"}</h2>

        <hr />

        <div
          style={{
            display: "grid",
            gap: 15,
            marginTop: 20,
          }}
        >
          <input
            name="departmentName"
            value={form.departmentName}
            onChange={handleChange}
            placeholder="Department Name"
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
                departmentName: "",
              });

              onClose();
            }}
          >
            Cancel
          </button>

          <button disabled={saving} onClick={handleSubmit}>
            {saving
              ? "Saving..."
              : department
                ? "Update Department"
                : "Save Department"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DepartmentModal;
