import { useState, useEffect } from "react";

import { getDesignations } from "../api/designation.api";

const useDesignations = () => {
    const [designations, setDesignations] = useState([]);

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

    const fetchDesignations = async () => {
        try {
            setLoading(true);

            const response = await getDesignations(filters);

            setDesignations(response.data.data.designations);

            setPagination({
                total: response.data.data.total,
                page: response.data.data.page,
                limit: response.data.data.limit,
                totalPages: response.data.data.totalPages,
            });

            setError("");

        } catch (err) {

            console.error(err);

            setError("Unable to load designations");

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {
        fetchDesignations();
    }, [filters]);

    return {
        designations,
        loading,
        error,
        filters,
        setFilters,
        refreshDesignations: fetchDesignations,
        pagination,
    };
};

export default useDesignations;