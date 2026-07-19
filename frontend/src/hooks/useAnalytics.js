import { useEffect, useState } from "react";

import {
  getAnalytics,
  getStatusChart,
  getPriorityChart,
  getMonthlyChart,
} from "../api/analytics.api";

const useAnalytics = () => {
  const [stats, setStats] = useState(null);

  const [statusChart, setStatusChart] = useState([]);

  const [priorityChart, setPriorityChart] = useState([]);

  const [monthlyChart, setMonthlyChart] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        setLoading(true);
        setError("");

        const [
          statsResponse,
          statusResponse,
          priorityResponse,
          monthlyResponse,
        ] = await Promise.all([
          getAnalytics(),
          getStatusChart(),
          getPriorityChart(),
          getMonthlyChart(),
        ]);

        setStats(statsResponse.data.data);

        setStatusChart(
          statusResponse.data.data || []
        );

        setPriorityChart(
          priorityResponse.data.data || []
        );

        setMonthlyChart(
          monthlyResponse.data.data || []
        );

      } catch (err) {
        console.error(
          "Analytics Error:",
          err
        );

        setError(
          err.response?.data?.message ||
            "Failed to load analytics"
        );

      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  return {
    stats,
    statusChart,
    priorityChart,
    monthlyChart,
    loading,
    error,
  };
};

export default useAnalytics;