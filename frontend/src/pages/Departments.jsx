import { useState } from "react";

import DepartmentHeader from "../components/department/DepartmentHeader";
import DepartmentFilters from "../components/department/DepartmentFilters";
import DepartmentTable from "../components/department/DepartmentTable";
import DepartmentPagination from "../components/department/DepartmentPagination";
import DepartmentModal from "../components/department/DepartmentModal";

import useDepartments from "../hooks/useDepartments";

import { deleteDepartment } from "../api/department.api";

const Departments = () => {
  const [openModal, setOpenModal] = useState(false);

  const [selectedDepartment, setSelectedDepartment] = useState(null);

  const {
    departments,
    loading,
    error,
    filters,
    setFilters,
    pagination,
    refreshDepartments,
  } = useDepartments();

  const handleEdit = (department) => {
    setSelectedDepartment(department);

    setOpenModal(true);
  };

  const handleDelete = async (department) => {
    const confirmDelete = window.confirm(
      `Delete ${department.department_name}?`,
    );

    if (!confirmDelete) return;

    try {
      await deleteDepartment(department.id);

      await refreshDepartments();

      alert("Department deleted successfully");
    } catch (err) {
      console.error(err);

      alert(err.response?.data?.message || "Unable to delete department");
    }
  };

  if (loading) {
    return <h2>Loading Departments...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <DepartmentHeader
        onAddDepartment={() => {
          setSelectedDepartment(null);
          setOpenModal(true);
        }}
      />

      <DepartmentFilters filters={filters} setFilters={setFilters} />

      <DepartmentTable
        departments={departments}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <DepartmentPagination
        pagination={pagination}
        filters={filters}
        setFilters={setFilters}
      />

      <DepartmentModal
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setSelectedDepartment(null);
        }}
        department={selectedDepartment}
        refreshDepartments={refreshDepartments}
      />
    </div>
  );
};

export default Departments;
