import React, { useEffect, useState } from "react";

import { getDepartments } from "../../api/department.api";
import { getDesignations } from "../../api/designation.api";
import { getRoles } from "../../api/role.api";
import {
  createEmployee,
  updateEmployee,
} from "../../api/employee.api";

const EmployeeModal = ({
  open,
  onClose,
  employee,
  refreshEmployees,
}) => {

  // ==========================================
  // Master Data
  // ==========================================

  const [departments, setDepartments] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [roles, setRoles] = useState([]);

  const [saving, setSaving] = useState(false);
  const [loadingMasterData, setLoadingMasterData] = useState(false);

  // ==========================================
  // Form State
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
      setForm({
        employeeCode: employee.employee_code || "",
        fullName: employee.full_name || "",
        email: employee.email || "",
        phone: employee.phone || "",

        departmentId:
          employee.department_id ||
          employee.departments?.id ||
          "",

        designationId:
          employee.designation_id ||
          employee.designations?.id ||
          "",

        roleId:
          employee.role_id ||
          employee.roles?.id ||
          "",

        status: employee.status || "ACTIVE",

        password: "",
      });
    } else {
      // Reset form when adding a new employee
      setForm(initialForm);
    }
  }, [employee, open]);

  // ==========================================
  // Load Departments, Designations and Roles
  // ==========================================

  useEffect(() => {
    if (!open) return;

    const loadMasterData = async () => {
      try {
        setLoadingMasterData(true);

        const [deptRes, desigRes, roleRes] =
          await Promise.all([
            getDepartments(),
            getDesignations(),
            getRoles(),
          ]);

        console.log(
          "Departments Response:",
          deptRes.data
        );

        console.log(
          "Designations Response:",
          desigRes.data
        );

        console.log(
          "Roles Response:",
          roleRes.data
        );

        // Department API:
        // data: {
        //     departments: [...]
        // }

        const departmentList =
          deptRes?.data?.data?.departments || [];

        // Designation API:
        // data: {
        //     designations: [...]
        // }

        const designationList =
          desigRes?.data?.data?.designations || [];

        /*
         * Role API may return either:
         *
         * data: {
         *     roles: [...]
         * }
         *
         * OR directly:
         *
         * data: [...]
         *
         * This safely handles both.
         */

        const roleData = roleRes?.data?.data;

        const roleList = Array.isArray(roleData)
          ? roleData
          : roleData?.roles || [];

        setDepartments(
          Array.isArray(departmentList)
            ? departmentList
            : []
        );

        setDesignations(
          Array.isArray(designationList)
            ? designationList
            : []
        );

        setRoles(
          Array.isArray(roleList)
            ? roleList
            : []
        );

      } catch (err) {
        console.error(
          "Failed to load employee master data:",
          err
        );

        setDepartments([]);
        setDesignations([]);
        setRoles([]);

        alert(
          err.response?.data?.message ||
            "Unable to load employee form data"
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

      // Basic frontend validation

      if (
        !form.employeeCode ||
        !form.fullName ||
        !form.email ||
        !form.departmentId ||
        !form.designationId ||
        !form.roleId
      ) {
        alert(
          "Please fill all required employee fields"
        );

        return;
      }

      // Password required only when creating employee

      if (!employee && !form.password) {
        alert(
          "Password is required when creating an employee"
        );

        return;
      }

      /*
       * When updating, don't send an empty password.
       * Otherwise backend validation/update logic may
       * try to update the password with an empty value.
       */

      const employeeData = {
        ...form,
      };

      if (employee && !employeeData.password) {
        delete employeeData.password;
      }

      console.log(
        "Employee Form Data:",
        employeeData
      );

      if (employee) {

        await updateEmployee(
          employee.id,
          employeeData
        );

      } else {

        await createEmployee(employeeData);

      }

      alert(
        employee
          ? "Employee updated successfully"
          : "Employee created successfully"
      );

      // Refresh employee table

      if (refreshEmployees) {
        await refreshEmployees();
      }

      // Close modal

      onClose();

    } catch (err) {

      console.error(
        "Employee save error:",
        err
      );

      alert(
        err.response?.data?.message ||
          "Unable to save employee"
      );

    } finally {

      setSaving(false);

    }
  };

  // ==========================================
  // Don't Render If Modal Closed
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
        background: "rgba(0,0,0,.45)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999,
      }}
    >

      <div
        style={{
          width: 700,
          maxWidth: "90%",
          background: "#fff",
          borderRadius: 12,
          padding: 25,
        }}
      >

        <h2>
          {employee
            ? "Edit Employee"
            : "Add Employee"}
        </h2>

        <hr />

        {loadingMasterData ? (

          <p
            style={{
              marginTop: 20,
            }}
          >
            Loading form data...
          </p>

        ) : (

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "1fr 1fr",
              gap: 15,
              marginTop: 20,
            }}
          >

            {/* Employee Code */}

            <input
              name="employeeCode"
              value={form.employeeCode}
              onChange={handleChange}
              placeholder="Employee Code"
            />

            {/* Full Name */}

            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Full Name"
            />

            {/* Email */}

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
            />

            {/* Phone */}

            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone"
            />

            {/* Department */}

            <select
              name="departmentId"
              value={form.departmentId}
              onChange={handleChange}
            >

              <option value="">
                Select Department
              </option>

              {departments.map((dept) => (
                <option
                  key={dept.id}
                  value={dept.id}
                >
                  {dept.department_name}
                </option>
              ))}

            </select>

            {/* Designation */}

            <select
              name="designationId"
              value={form.designationId}
              onChange={handleChange}
            >

              <option value="">
                Select Designation
              </option>

              {designations.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.designation_name}
                </option>
              ))}

            </select>

            {/* Role */}

            <select
              name="roleId"
              value={form.roleId}
              onChange={handleChange}
            >

              <option value="">
                Select Role
              </option>

              {roles.map((role) => (
                <option
                  key={role.id}
                  value={role.id}
                >
                  {role.role_name}
                </option>
              ))}

            </select>

            {/* Status */}

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >

              <option value="ACTIVE">
                ACTIVE
              </option>

              <option value="INACTIVE">
                INACTIVE
              </option>

              <option value="SUSPENDED">
                SUSPENDED
              </option>

            </select>

            {/* Password */}

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder={
                employee
                  ? "New Password (optional)"
                  : "Password"
              }
            />

          </div>

        )}

        {/* Buttons */}

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: 25,
            gap: 10,
          }}
        >

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={
              saving ||
              loadingMasterData
            }
            onClick={handleSubmit}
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