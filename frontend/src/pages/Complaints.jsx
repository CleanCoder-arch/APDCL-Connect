import { useState } from "react";

import ComplaintHeader from "../components/complaint/ComplaintHeader";
import ComplaintFilters from "../components/complaint/ComplaintFilters";
import ComplaintTable from "../components/complaint/ComplaintTable";
import ComplaintPagination from "../components/complaint/ComplaintPagination";
import ComplaintModal from "../components/complaint/ComplaintModal";
import ComplaintAssignModal from "../components/complaint/ComplaintAssignModal";

import ComplaintStatusModal from "../components/complaint/ComplaintStatusModal";

import CreateComplaintModal from "../components/complaint/CreateComplaintModal";

import useComplaints from "../hooks/useComplaints";

const Complaints = () => {
  const [viewModalOpen, setViewModalOpen] = useState(false);

  const [assignModalOpen, setAssignModalOpen] = useState(false);

  const [statusModalOpen, setStatusModalOpen] = useState(false);

  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const [createModalOpen, setCreateModalOpen] = useState(false);

  const handleAssign = (complaint) => {
    setSelectedComplaint(complaint);

    setAssignModalOpen(true);
  };

  const handleStatus = (complaint) => {
    setSelectedComplaint(complaint);

    setStatusModalOpen(true);
  };

  const {
    complaints,
    loading,
    error,
    filters,
    setFilters,
    pagination,
    refreshComplaints,
  } = useComplaints();

  const handleView = (complaint) => {
    setSelectedComplaint(complaint);
    setViewModalOpen(true);
  };

  console.log("loading =", loading);
  console.log("complaints =", complaints);

  if (loading) {
    return <h2>Loading Complaints...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  console.log("Complaints page:", complaints);

  return (
    <div>
      <ComplaintHeader
        onAddComplaint={() => {
          setCreateModalOpen(true);
        }}
      />

      <ComplaintFilters filters={filters} setFilters={setFilters} />

      <ComplaintTable
        complaints={complaints}
        onView={handleView}
        onAssign={handleAssign}
        onStatus={handleStatus}
      />

      <ComplaintPagination
        pagination={pagination}
        filters={filters}
        setFilters={setFilters}
      />

      <CreateComplaintModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        refreshComplaints={refreshComplaints}
      />

      <ComplaintModal
        open={viewModalOpen}
        onClose={() => {
          setViewModalOpen(false);
          setSelectedComplaint(null);
        }}
        complaint={selectedComplaint}
        refreshComplaints={refreshComplaints}
      />

      <ComplaintAssignModal
        open={assignModalOpen}
        onClose={() => {
          setAssignModalOpen(false);

          setSelectedComplaint(null);
        }}
        complaint={selectedComplaint}
        refreshComplaints={refreshComplaints}
      />

      <ComplaintStatusModal
        open={statusModalOpen}
        onClose={() => {
          setStatusModalOpen(false);

          setSelectedComplaint(null);
        }}
        complaint={selectedComplaint}
        refreshComplaints={refreshComplaints}
      />
    </div>
  );
};

export default Complaints;
