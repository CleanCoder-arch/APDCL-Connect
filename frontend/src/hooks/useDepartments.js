import { useState, useEffect } from "react";

import { getDepartments } from "../api/department.api";

const useDepartments = () => {
    const [departments, setDepartments] = useState([]);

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
        page: 1,
        limit: 10,
    });

    const fetchDepartments = async () => {
        try {
            setLoading(true);

            const response = await getDepartments(filters);

            console.log(response.data);

            setDepartments(response.data.data.departments);

            setPagination({
                total: response.data.data.total,
                page: response.data.data.page,
                limit: response.data.data.limit,
                totalPages: response.data.data.totalPages,
            });

            setError("");
        } catch (err) {
            console.error(err);

            setError("Unable to load departments");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDepartments();
    }, [filters]);

    return {
        departments,
        loading,
        error,
        filters,
        setFilters,
        refreshDepartments: fetchDepartments,
        pagination,
    };
};

export default useDepartments;