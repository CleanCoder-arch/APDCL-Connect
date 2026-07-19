const ComplaintFilters = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
      page: 1,
    }));
  };

  return (
    <div
      style={{
        display: "flex",
        gap: 15,
        flexWrap: "wrap",
        marginBottom: 20,
      }}
    >
      {/* Search */}

      <input
        type="text"
        name="search"
        placeholder="Search Complaint..."
        value={filters.search || ""}
        onChange={handleChange}
        style={inputStyle}
      />

      {/* Status */}

      <select
        name="status"
        value={filters.status || ""}
        onChange={handleChange}
        style={inputStyle}
      >
        <option value="">All Status</option>
        <option value="OPEN">Open</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="RESOLVED">Resolved</option>
        <option value="REJECTED">Rejected</option>
        <option value="CLOSED">Closed</option>
      </select>

      {/* Priority */}

      <select
        name="priority"
        value={filters.priority || ""}
        onChange={handleChange}
        style={inputStyle}
      >
        <option value="">All Priority</option>
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
        <option value="CRITICAL">Critical</option>
      </select>
    </div>
  );
};

const inputStyle = {
  padding: "10px",
  minWidth: "200px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  fontSize: "14px",
};

export default ComplaintFilters;