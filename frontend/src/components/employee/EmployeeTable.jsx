import "./Employee.css";

const EmployeeTable = ({
  employees,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="table-card">

      <table className="employee-table">

        <thead>
          <tr>
            <th>Employee Code</th>
            <th>Employee</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Status</th>
            <th style={{ textAlign: "center" }}>
              Actions
            </th>
          </tr>
        </thead>

        <tbody>

          {employees.length === 0 ? (

            <tr>
              <td
                colSpan={6}
                className="empty-state"
              >
                No employees found.
              </td>
            </tr>

          ) : (

            employees.map((employee) => (

              <tr key={employee.id}>

                <td className="employee-code">
                  {employee.employee_code}
                </td>

                <td>

                  <div className="employee-info">

                    <span className="employee-name">
                      {employee.full_name}
                    </span>

                    <span className="employee-email">
                      {employee.email}
                    </span>

                  </div>

                </td>

                <td>
                  {employee.departments?.department_name}
                </td>

                <td>
                  {employee.designations
                    ?.designation_name}
                </td>

                <td>

                  <span
                    className={`status-badge ${
                      employee.status === "ACTIVE"
                        ? "active"
                        : employee.status ===
                          "SUSPENDED"
                        ? "suspended"
                        : "inactive"
                    }`}
                  >
                    {employee.status}
                  </span>

                </td>

                <td>

                  <div className="action-buttons">

                    <button
                      className="edit-btn"
                      onClick={() =>
                        onEdit(employee)
                      }
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        onDelete(employee)
                      }
                    >
                      🗑 Delete
                    </button>

                  </div>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
};

export default EmployeeTable;