import { useEffect, useState } from "react";

import { assignComplaint } from "../../api/complaint.api";
import { getEmployees } from "../../api/employee.api";

const ComplaintAssignModal = ({
  open,
  onClose,
  complaint,
  refreshComplaints,
}) => {
  const [employees, setEmployees] = useState([]);
  const [assignedTo, setAssignedTo] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingEmployees, setLoadingEmployees] = useState(false);

  // Load employees whenever modal opens
  useEffect(() => {
    if (!open) return;

    const loadEmployees = async () => {
      try {
        setLoadingEmployees(true);

        const response = await getEmployees({
          page: 1,
          limit: 100,
        });

        const employeeList =
          response?.data?.data?.employees || [];

        setEmployees(employeeList);
      } catch (err) {
        console.error("Failed to load employees:", err);
        setEmployees([]);
      } finally {
        setLoadingEmployees(false);
      }
    };

    loadEmployees();
  }, [open]);

  // Set currently assigned employee
  useEffect(() => {
    if (complaint?.assigned_employee?.id) {
      setAssignedTo(complaint.assigned_employee.id);
    } else {
      setAssignedTo("");
    }
  }, [complaint]);

  // Assign complaint
  const handleAssign = async () => {
    if (!complaint?.id) {
      alert("Invalid complaint");
      return;
    }

    if (!assignedTo) {
      alert("Please select an employee");
      return;
    }

    try {
      setLoading(true);

      await assignComplaint(
        complaint.id,
        assignedTo
      );

      alert("Complaint assigned successfully");

      await refreshComplaints();

      onClose();
    } catch (err) {
      console.error(
        "Complaint assignment error:",
        err
      );

      alert(
        err.response?.data?.message ||
          "Unable to assign complaint"
      );
    } finally {
      setLoading(false);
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
          width: 500,
          background: "#fff",
          borderRadius: 10,
          padding: 25,
        }}
      >
        <h2>Assign Complaint</h2>

        <hr />

        <div style={{ marginTop: 20 }}>
          <label>Employee</label>

          <select
            value={assignedTo}
            onChange={(e) =>
              setAssignedTo(e.target.value)
            }
            disabled={loadingEmployees || loading}
            style={{
              width: "100%",
              padding: 10,
              marginTop: 10,
            }}
          >
            <option value="">
              {loadingEmployees
                ? "Loading Employees..."
                : "Select Employee"}
            </option>

            {employees.map((employee) => (
              <option
                key={employee.id}
                value={employee.id}
              >
                {employee.full_name} -{" "}
                {employee.employee_code}
              </option>
            ))}
          </select>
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
            disabled={
              loading ||
              loadingEmployees ||
              !assignedTo
            }
            onClick={handleAssign}
          >
            {loading
              ? "Assigning..."
              : "Assign"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComplaintAssignModal;