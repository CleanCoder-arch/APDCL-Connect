import { useEffect, useState } from "react";

import { getComplaints } from "../api/complaint.api";

const useComplaints = () => {
    const [complaints, setComplaints] = useState([]);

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
        status: "",
        priority: "",
        department: "",
        category: "",
        sort: "newest",
        page: 1,
        limit: 10,
    });

    const fetchComplaints = async () => {

        console.log("====== FETCH START ======");

        try {

            setLoading(true);
            console.log("Loading = TRUE");

            const response = await getComplaints(filters);

            console.log("API RESPONSE:", response.data);

            setComplaints(response.data.data.complaints);

            console.log(
                "Hook complaints:",
                response.data.data.complaints
            );

            console.log("Complaints updated");

            setPagination({
                total: response.data.data.total,
                page: response.data.data.page,
                limit: response.data.data.limit,
                totalPages: response.data.data.totalPages,
            });

            console.log("Pagination updated");

            setError("");

        } catch (err) {

            console.error("FETCH ERROR:", err);

            setError("Unable to load complaints");

        } finally {

            console.log("Loading = FALSE");

            setLoading(false);

            console.log("====== FETCH END ======");

        }
    };
    useEffect(() => {
        fetchComplaints();
    }, [filters]);

    return {
        complaints,
        loading,
        error,
        filters,
        setFilters,
        pagination,
        refreshComplaints: fetchComplaints,
    };
};

export default useComplaints;