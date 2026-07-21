import { useEffect, useState } from "react";
import { getDepartmentEmployees } from "../api/department.api";

const useDepartmentEmployees = (departmentId, open) => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open || !departmentId) return;

    const loadEmployees = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await getDepartmentEmployees(departmentId);

        setEmployees(res.data.data || []);
      } catch (err) {
        console.error(err);

        setError(
          err.response?.data?.message ||
          "Unable to load employees"
        );
      } finally {
        setLoading(false);
      }
    };

    loadEmployees();
  }, [departmentId, open]);

  return {
    employees,
    loading,
    error,
  };
};

export default useDepartmentEmployees;