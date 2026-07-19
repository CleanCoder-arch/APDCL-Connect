const RecentEmployees = ({ employees }) => {
  if (!employees || employees.length === 0) {
    return null;
  }

  return (
    <div
      style={{
        marginTop: 40,
        background: "#fff",
        borderRadius: 12,
        padding: 24,
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          marginBottom: 20,
          color: "#1e293b",
        }}
      >
        Recent Employees
      </h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th align="left">Code</th>

            <th align="left">Name</th>

            <th align="left">Department</th>

            <th align="left">Designation</th>

            <th align="left">Status</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.employee_code}>
              <td>{employee.employee_code}</td>

              <td>{employee.full_name}</td>

              <td>{employee.departments?.department_name || "-"}</td>

              <td>{employee.designations?.designation_name || "-"}</td>

              <td>
                <span
                  style={{
                    color: employee.status === "ACTIVE" ? "#10B981" : "#EF4444",
                    fontWeight: 600,
                  }}
                >
                  {employee.status || "ACTIVE"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentEmployees;
