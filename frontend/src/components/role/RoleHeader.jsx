const RoleHeader = ({ onAddRole }) => {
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
        <h1>Roles</h1>

        <p>Manage all roles of APDCL.</p>
      </div>

      <button onClick={onAddRole}>
        + Add Role
      </button>
    </div>
  );
};

export default RoleHeader;