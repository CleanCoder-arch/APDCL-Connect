import { useState } from "react";

import useDepartmentDashboard from "../hooks/useDepartmentDashboard";

import DepartmentSummaryCards from "../components/department/DepartmentSummaryCards";
import DepartmentGrid from "../components/department/DepartmentGrid";
import DepartmentEmployeeModal from "../components/department/DepartmentEmployeeModal";

const DepartmentDashboard = () => {
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  const { dashboard, loading, error } = useDepartmentDashboard();

  if (loading) {
    return <h2>Loading Department Dashboard...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!dashboard) return <h2>Loading...</h2>;

  return (
    <div>
      {/* PAGE HEADER */}

      <div
        style={{
          marginBottom: "30px",
        }}
      >
        <h1
          style={{
            marginBottom: "8px",
            color: "#172033",
          }}
        >
          Department Dashboard
        </h1>

        <p
          style={{
            color: "#64748b",
          }}
        >
          View department statistics and employee distribution.
        </p>
      </div>

      <DepartmentSummaryCards summary={dashboard.summary} />

      <DepartmentGrid
        departments={dashboard.departments}
        onViewEmployees={(department) => setSelectedDepartment(department)}
      />

      <DepartmentEmployeeModal
        open={!!selectedDepartment}
        department={selectedDepartment}
        onClose={() => setSelectedDepartment(null)}
      />
    </div>
  );
};

export default DepartmentDashboard;
