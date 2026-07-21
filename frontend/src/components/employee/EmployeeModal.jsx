import React, { useEffect, useState } from "react";

import { getDepartments } from "../../api/department.api";
import { getDesignations } from "../../api/designation.api";
import { getRoles } from "../../api/role.api";

import { createEmployee, updateEmployee } from "../../api/employee.api";

const EmployeeModal = ({ open, onClose, employee, refreshEmployees }) => {
  // ==========================================
  // Master Data
  // ==========================================

  const [departments, setDepartments] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [roles, setRoles] = useState([]);

  const [saving, setSaving] = useState(false);
  const [loadingMasterData, setLoadingMasterData] = useState(false);

  // ==========================================
  // Initial Form
  // ==========================================

  const initialForm = {
    employeeCode: "",
    fullName: "",
    email: "",
    phone: "",
    departmentId: "",
    designationId: "",
    roleId: "",
    status: "ACTIVE",
    password: "",
  };

  const [form, setForm] = useState(initialForm);

  // Stores original employee data.
  // Used to detect which fields actually changed.
  const [originalForm, setOriginalForm] = useState(initialForm);

  // ==========================================
  // Input Styles
  // ==========================================

  const inputStyle = {
    width: "100%",
    padding: "11px 12px",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    fontSize: "14px",
    boxSizing: "border-box",
    outline: "none",
    background: "#ffffff",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "6px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#1f2937",
  };

  const fieldStyle = {
    display: "flex",
    flexDirection: "column",
  };

  // ==========================================
  // Handle Input Change
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // Populate Form For Edit
  // ==========================================

  useEffect(() => {
    if (!open) return;

    if (employee) {
      const employeeFormData = {
        employeeCode: employee.employee_code || "",

        fullName: employee.full_name || "",

        email: employee.email || "",

        phone: employee.phone || "",

        departmentId: employee.department_id || employee.departments?.id || "",

        designationId:
          employee.designation_id || employee.designations?.id || "",

        roleId: employee.role_id || employee.roles?.id || "",

        status: employee.status || "ACTIVE",

        // Password is never loaded while editing
        password: "",
      };

      setForm(employeeFormData);

      // Save original data for change detection
      setOriginalForm(employeeFormData);
    } else {
      setForm(initialForm);
      setOriginalForm(initialForm);
    }
  }, [employee, open]);

  // ==========================================
  // Load Master Data
  // ==========================================

  // ==========================================
  // Load Departments, Designations and Roles
  // ==========================================

  useEffect(() => {
    if (!open) return;

    const loadMasterData = async () => {
      try {
        setLoadingMasterData(true);

        const [deptRes, desigRes, roleRes] = await Promise.all([
          getDepartments(),
          getDesignations(),
          getRoles(),
        ]);

        console.log("Department Response:", deptRes);
        console.log("Designation Response:", desigRes);
        console.log("Role Response:", roleRes);

        // Handle possible API response structures
        const departmentList =
          deptRes?.data?.data?.departments ||
          deptRes?.data?.data ||
          deptRes?.data?.departments ||
          [];

        const designationList =
          desigRes?.data?.data?.designations ||
          desigRes?.data?.data ||
          desigRes?.data?.designations ||
          [];

        const roleList =
          roleRes?.data?.data?.roles ||
          roleRes?.data?.data ||
          roleRes?.data?.roles ||
          [];

        setDepartments(Array.isArray(departmentList) ? departmentList : []);

        setDesignations(Array.isArray(designationList) ? designationList : []);

        setRoles(Array.isArray(roleList) ? roleList : []);
      } catch (err) {
        console.error("Failed to load master data:", err);

        setDepartments([]);
        setDesignations([]);
        setRoles([]);

        alert(
          err.response?.data?.message || "Unable to load employee form data",
        );
      } finally {
        setLoadingMasterData(false);
      }
    };

    loadMasterData();
  }, [open]);

  // ==========================================
  // Submit Employee
  // ==========================================

  const handleSubmit = async () => {
    if (saving) return;

    try {
      setSaving(true);

      // ========================================
      // CREATE EMPLOYEE
      // ========================================

      if (!employee) {
        if (
          !form.employeeCode ||
          !form.fullName ||
          !form.email ||
          !form.departmentId ||
          !form.designationId ||
          !form.roleId
        ) {
          alert("Please fill all required employee fields");

          return;
        }

        if (!form.password) {
          alert("Password is required when creating an employee");

          return;
        }

        await createEmployee(form);

        alert("Employee created successfully");
      }

      // ========================================
      // UPDATE EMPLOYEE
      // ========================================
      else {
        /*
         * Only send fields that have actually
         * changed.
         *
         * Password is intentionally excluded.
         * Admin cannot change employee password.
         */

        const changedData = {};

        if (form.fullName !== originalForm.fullName) {
          changedData.fullName = form.fullName;
        }

        if (form.email !== originalForm.email) {
          changedData.email = form.email;
        }

        if (form.phone !== originalForm.phone) {
          changedData.phone = form.phone;
        }

        if (form.departmentId !== originalForm.departmentId) {
          changedData.departmentId = form.departmentId;
        }

        if (form.designationId !== originalForm.designationId) {
          changedData.designationId = form.designationId;
        }

        if (form.roleId !== originalForm.roleId) {
          changedData.roleId = form.roleId;
        }

        if (form.status !== originalForm.status) {
          changedData.status = form.status;
        }

        // Check if anything changed

        if (Object.keys(changedData).length === 0) {
          alert("No changes detected");

          return;
        }

        console.log("Updated Employee Fields:", changedData);

        await updateEmployee(employee.id, changedData);

        alert("Employee updated successfully");
      }

      // ========================================
      // Refresh Employee Table
      // ========================================

      if (refreshEmployees) {
        await refreshEmployees();
      }

      // ========================================
      // Close Modal
      // ========================================

      onClose();
    } catch (err) {
      console.error("Employee save error:", err);

      alert(err.response?.data?.message || "Unable to save employee");
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // Don't Render If Closed
  // ==========================================

  if (!open) {
    return null;
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15, 23, 42, 0.55)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999,
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "700px",
          maxWidth: "95%",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#ffffff",
          borderRadius: "12px",
          padding: "28px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.20)",
        }}
      >
        {/* ====================================
            Modal Header
        ==================================== */}

        <div>
          <h2
            style={{
              margin: 0,
              color: "#172033",
            }}
          >
            {employee ? "Edit Employee" : "Add Employee"}
          </h2>

          <p
            style={{
              marginTop: "6px",
              color: "#64748b",
              fontSize: "14px",
            }}
          >
            {employee
              ? "Update only the employee information that needs to be changed."
              : "Enter the employee details to create a new account."}
          </p>
        </div>

        <hr
          style={{
            margin: "20px 0",
            border: 0,
            borderTop: "1px solid #e5e7eb",
          }}
        />

        {/* ====================================
            Loading
        ==================================== */}

        {loadingMasterData ? (
          <p>Loading employee form...</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "18px",
            }}
          >
            {/* =================================
                Employee Code
            ================================= */}

            <div style={fieldStyle}>
              <label style={labelStyle}>Employee Code *</label>

              <input
                name="employeeCode"
                value={form.employeeCode}
                onChange={handleChange}
                placeholder="e.g. EMP0008"
                disabled={!!employee}
                style={{
                  ...inputStyle,
                  background: employee ? "#f1f5f9" : "#ffffff",
                  cursor: employee ? "not-allowed" : "text",
                }}
              />

              {employee && (
                <small
                  style={{
                    marginTop: "5px",
                    color: "#64748b",
                  }}
                >
                  Employee code cannot be changed
                </small>
              )}
            </div>

            {/* =================================
                Full Name
            ================================= */}

            <div style={fieldStyle}>
              <label style={labelStyle}>Full Name *</label>

              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Enter full name"
                style={inputStyle}
              />
            </div>

            {/* =================================
                Email
            ================================= */}

            <div style={fieldStyle}>
              <label style={labelStyle}>Email Address *</label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="employee@apdcl.com"
                style={inputStyle}
              />
            </div>

            {/* =================================
                Phone
            ================================= */}

            <div style={fieldStyle}>
              <label style={labelStyle}>Phone Number</label>

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                style={inputStyle}
              />
            </div>

            {/* =================================
                Department
            ================================= */}

            <div style={fieldStyle}>
              <label style={labelStyle}>Department *</label>

              <select
                name="departmentId"
                value={form.departmentId}
                onChange={handleChange}
                style={inputStyle}
              >
                <option value="">Select Department</option>

                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.department_name}
                  </option>
                ))}
              </select>
            </div>

            {/* =================================
                Designation
            ================================= */}

            <div style={fieldStyle}>
              <label style={labelStyle}>Designation *</label>

              <select
                name="designationId"
                value={form.designationId}
                onChange={handleChange}
                style={inputStyle}
              >
                <option value="">Select Designation</option>

                {designations.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.designation_name}
                  </option>
                ))}
              </select>
            </div>

            {/* =================================
                Role
            ================================= */}

            <div style={fieldStyle}>
              <label style={labelStyle}>Role *</label>

              <select
                name="roleId"
                value={form.roleId}
                onChange={handleChange}
                style={inputStyle}
              >
                <option value="">Select Role</option>

                {roles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.role_name}
                  </option>
                ))}
              </select>
            </div>

            {/* =================================
                Status
            ================================= */}

            <div style={fieldStyle}>
              <label style={labelStyle}>Employee Status</label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                style={inputStyle}
              >
                <option value="ACTIVE">ACTIVE</option>

                <option value="INACTIVE">INACTIVE</option>

                <option value="SUSPENDED">SUSPENDED</option>
              </select>
            </div>

            {/* =================================
                Password
                ONLY visible when adding employee
            ================================= */}

            {!employee && (
              <div style={fieldStyle}>
                <label style={labelStyle}>Initial Password *</label>

                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter initial password"
                  style={inputStyle}
                />

                <small
                  style={{
                    marginTop: "5px",
                    color: "#64748b",
                  }}
                >
                  The employee can change their password after login.
                </small>
              </div>
            )}
          </div>
        )}

        {/* ====================================
            Buttons
        ==================================== */}

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "28px",
            gap: "12px",
          }}
        >
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            style={{
              padding: "10px 20px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
              background: "#ffffff",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={saving || loadingMasterData}
            onClick={handleSubmit}
            style={{
              padding: "10px 22px",
              borderRadius: "6px",
              border: "none",
              background: "#2563eb",
              color: "#ffffff",
              cursor: saving || loadingMasterData ? "not-allowed" : "pointer",
              fontWeight: "600",
            }}
          >
            {saving
              ? "Saving..."
              : employee
                ? "Update Employee"
                : "Save Employee"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeModal;
