const DesignationHeader = ({ onAddDesignation }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "25px",
      }}
    >
      <div>
        <h1>Designations</h1>

        <p>Manage all designations of APDCL.</p>
      </div>

      <button onClick={onAddDesignation}>
        + Add Designation
      </button>
    </div>
  );
};

export default DesignationHeader;