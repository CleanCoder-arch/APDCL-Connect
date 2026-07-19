const EmployeeHeader = ({ onAddEmployee }) => {
    return (
        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "25px"
            }}
        >
            <div>
                <h1>Employees</h1>
                <p>Manage all employees of APDCL.</p>
            </div>

            <button onClick={onAddEmployee}>
                + Add Employee
            </button>
        </div>
    );
};

export default EmployeeHeader;