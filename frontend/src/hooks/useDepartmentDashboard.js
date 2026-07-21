import { useEffect, useState } from "react";
import { getDepartmentDashboard } from "../api/department.api";

const useDepartmentDashboard = () => {

  const [dashboard, setDashboard] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const loadDashboard = async () => {

    try {

      setLoading(true);

      setError("");

      const response = await getDepartmentDashboard();

      setDashboard(response.data.data);

    } catch (err) {

      console.error(err);

      setError(
        err.response?.data?.message ||
        "Unable to load department dashboard."
      );

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return {
    dashboard,
    loading,
    error,
    refreshDashboard: loadDashboard,
  };

};

export default useDepartmentDashboard;