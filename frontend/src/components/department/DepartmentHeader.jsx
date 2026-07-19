const DepartmentHeader = ({ onAddDepartment }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 30,
      }}
    >
      <div>
        <h1>Departments</h1>

        <p>Manage all APDCL Departments.</p>
      </div>

      <button onClick={onAddDepartment}>
        + Add Department
      </button>
    </div>
  );
};

export default DepartmentHeader;