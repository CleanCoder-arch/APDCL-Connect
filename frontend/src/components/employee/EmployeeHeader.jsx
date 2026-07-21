const EmployeeHeader = ({ onAddEmployee }) => {
  return (
    <div className="employee-header">

      <div>
        <h1>Employees</h1>

        <p>
          Manage APDCL employee records, departments and access permissions.
        </p>
      </div>

      <button
        className="primary-btn"
        onClick={onAddEmployee}
      >
        + Add Employee
      </button>

    </div>
  );
};

export default EmployeeHeader;