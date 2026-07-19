import { useState } from "react";

import RoleHeader from "../components/role/RoleHeader";
import RoleFilters from "../components/role/RoleFilters";
import RoleTable from "../components/role/RoleTable";
import RolePagination from "../components/role/RolePagination";
import RoleModal from "../components/role/RoleModal";

import useRoles from "../hooks/useRoles";

import { deleteRole } from "../api/role.api";

const Roles = () => {
  const [openModal, setOpenModal] = useState(false);

  const [selectedRole, setSelectedRole] = useState(null);

  const {
    roles,
    loading,
    error,
    filters,
    setFilters,
    pagination,
    refreshRoles,
  } = useRoles();

  const handleEdit = (role) => {
    setSelectedRole(role);

    setOpenModal(true);
  };

  const handleDelete = async (role) => {
    const confirmDelete = window.confirm(
      `Delete ${role.role_name}?`
    );

    if (!confirmDelete) return;

    try {
      await deleteRole(role.id);

      await refreshRoles();

      alert("Role deleted successfully");
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
          "Unable to delete role"
      );
    }
  };

  if (loading) {
    return <h2>Loading Roles...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <RoleHeader
        onAddRole={() => {
          setSelectedRole(null);
          setOpenModal(true);
        }}
      />

      <RoleFilters
        filters={filters}
        setFilters={setFilters}
      />

      <RoleTable
        roles={roles}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <RolePagination
        pagination={pagination}
        filters={filters}
        setFilters={setFilters}
      />

      <RoleModal
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setSelectedRole(null);
        }}
        role={selectedRole}
        refreshRoles={refreshRoles}
      />
    </div>
  );
};

export default Roles;