import { useEffect, useState } from "react";
import { getDashboard } from "../api/dashboard.api";

const useDashboard = () => {

    const [dashboard, setDashboard] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const res = await getDashboard();

            setDashboard(res.data.data);

        }

        catch (err) {

            setError(err.response?.data?.message || "Failed to load dashboard");

        }

        finally {

            setLoading(false);

        }

    };

    return {

        dashboard,

        loading,

        error,

        refresh: loadDashboard

    };

};

export default useDashboard;