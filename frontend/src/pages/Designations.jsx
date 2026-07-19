import { useState } from "react";

import DesignationHeader from "../components/designation/DesignationHeader";
import DesignationFilters from "../components/designation/DesignationFilters";
import DesignationTable from "../components/designation/DesignationTable";
import DesignationPagination from "../components/designation/DesignationPagination";
import DesignationModal from "../components/designation/DesignationModal";

import useDesignations from "../hooks/useDesignations";

import { deleteDesignation } from "../api/designation.api";

const Designations = () => {

    const [openModal, setOpenModal] = useState(false);

    const [selectedDesignation, setSelectedDesignation] = useState(null);

    const {
        designations,
        loading,
        error,
        filters,
        setFilters,
        pagination,
        refreshDesignations
    } = useDesignations();

    const handleEdit = (designation) => {

        setSelectedDesignation(designation);

        setOpenModal(true);

    };

    const handleDelete = async (designation) => {

        const confirmDelete = window.confirm(
            `Delete ${designation.designation_name}?`
        );

        if (!confirmDelete) return;

        try {

            await deleteDesignation(designation.id);

            await refreshDesignations();

            alert("Designation deleted successfully");

        } catch (err) {

            console.error(err);

            alert(
                err.response?.data?.message ||
                "Unable to delete designation"
            );

        }

    };

    if (loading) {
        return <h2>Loading Designations...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    return (

        <div>

            <DesignationHeader
                onAddDesignation={() => {

                    setSelectedDesignation(null);

                    setOpenModal(true);

                }}
            />

            <DesignationFilters
                filters={filters}
                setFilters={setFilters}
            />

            <DesignationTable
                designations={designations}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            <DesignationPagination
                pagination={pagination}
                filters={filters}
                setFilters={setFilters}
            />

            <DesignationModal
                open={openModal}
                onClose={() => {

                    setOpenModal(false);

                    setSelectedDesignation(null);

                }}
                designation={selectedDesignation}
                refreshDesignations={refreshDesignations}
            />

        </div>

    );

};

export default Designations;