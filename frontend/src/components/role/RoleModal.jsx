import { useEffect, useState } from "react";

import {
  createRole,
  updateRole,
} from "../../api/role.api";

const RoleModal = ({
  open,
  onClose,
  role,
  refreshRoles,
}) => {
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    roleName: "",
  });

  useEffect(() => {
    if (!role) {
      setForm({
        roleName: "",
      });
      return;
    }

    setForm({
      roleName: role.role_name,
    });
  }, [role]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setSaving(true);

      if (role) {
        await updateRole(role.id, form);
      } else {
        await createRole(form);
      }

      alert(
        role
          ? "Role updated successfully"
          : "Role created successfully"
      );

      await refreshRoles();

      setForm({
        roleName: "",
      });

      onClose();
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
        "Unable to save role"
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
          {role ? "Edit Role" : "Add Role"}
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
            name="roleName"
            value={form.roleName}
            onChange={handleChange}
            placeholder="Role Name"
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
                roleName: "",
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
              : role
              ? "Update Role"
              : "Save Role"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleModal;