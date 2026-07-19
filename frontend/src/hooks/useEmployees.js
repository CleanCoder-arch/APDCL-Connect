import { useState, useEffect } from "react";
import { getEmployees } from "../api/employee.api";

const useEmployees = () => {
    const [employees, setEmployees] = useState([]);

    const [pagination, setPagination] = useState({
        total: 0,
        page: 1,
        limit: 2,
        totalPages: 1,
    });

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [filters, setFilters] = useState({
        search: "",
        status: "",
        department: "",
        role: "",
        page: 1,
        limit: 10, // change to 10 later
    });

    const fetchEmployees = async () => {
        try {
            setLoading(true);

            const response = await getEmployees(filters);

            setEmployees(response.data.data.employees);

            setPagination({
                total: response.data.data.total,
                page: response.data.data.page,
                limit: response.data.data.limit,
                totalPages: response.data.data.totalPages,
            });

            setError("");
        } catch (err) {
            console.error(err);

            setError("Unable to load employees");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, [filters]);

    return {
        employees,
        loading,
        error,
        filters,
        setFilters,
        refreshEmployees: fetchEmployees,
        pagination

    };
};

export default useEmployees;