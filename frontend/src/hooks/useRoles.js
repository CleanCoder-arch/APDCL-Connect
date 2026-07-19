import { useState, useEffect } from "react";

import { getRoles } from "../api/role.api";

const useRoles = () => {
  const [roles, setRoles] = useState([]);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    search: "",
    page: 1,
    limit: 10,
  });

  const fetchRoles = async () => {
    try {
      setLoading(true);

      const response = await getRoles(filters);

      console.log(response.data);

      setRoles(response.data.data.roles);

      setPagination({
        total: response.data.data.total,
        page: response.data.data.page,
        limit: response.data.data.limit,
        totalPages: response.data.data.totalPages,
      });

      setError("");
    } catch (err) {
      console.error(err);

      setError("Unable to load roles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, [filters]);

  return {
    roles,
    loading,
    error,
    filters,
    setFilters,
    refreshRoles: fetchRoles,
    pagination,
  };
};

export default useRoles;