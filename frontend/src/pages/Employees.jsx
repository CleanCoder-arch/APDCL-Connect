import { useState } from "react";

import EmployeeHeader from "../components/employee/EmployeeHeader";
import EmployeeFilters from "../components/employee/EmployeeFilters";
import EmployeeTable from "../components/employee/EmployeeTable";
import EmployeePagination from "../components/employee/EmployeePagination";
import EmployeeModal from "../components/employee/EmployeeModal";

import useEmployees from "../hooks/useEmployees";
import useRoles from "../hooks/useRoles";

import { deleteEmployee } from "../api/employee.api";

const Employees = () => {
  const [openModal, setOpenModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const {
    employees,
    loading,
    error,
    refreshEmployees,
    filters,
    setFilters,
    pagination,
  } = useEmployees();

  const { roles } = useRoles();

  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
    setOpenModal(true);
  };

  const handleDelete = async (employee) => {
    const confirmDelete = window.confirm(
      `Deactivate ${employee.full_name}?`
    );

    if (!confirmDelete) return;

    try {
      await deleteEmployee(employee.id);

      await refreshEmployees();

      alert("Employee deactivated successfully");
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
          "Unable to deactivate employee"
      );
    }
  };

  if (loading) return <h2>Loading Employees...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div className="employee-page">

      <EmployeeHeader
        onAddEmployee={() => {
          setSelectedEmployee(null);
          setOpenModal(true);
        }}
      />

      <EmployeeFilters
        filters={filters}
        setFilters={setFilters}
        roles={roles}
      />

      <EmployeeTable
        employees={employees}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <EmployeePagination
        pagination={pagination}
        filters={filters}
        setFilters={setFilters}
      />

      <EmployeeModal
        open={openModal}
        employee={selectedEmployee}
        refreshEmployees={refreshEmployees}
        onClose={() => {
          setOpenModal(false);
          setSelectedEmployee(null);
        }}
      />

    </div>
  );
};

export default Employees;