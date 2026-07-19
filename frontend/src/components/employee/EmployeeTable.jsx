const EmployeeTable = ({ employees, onEdit, onDelete }) => {
  return (
    <table border="1" cellPadding="10" width="100%">
      <thead>
        <tr>
          <th>Code</th>

          <th>Name</th>

          <th>Email</th>

          <th>Department</th>

          <th>Designation</th>

          <th>Status</th>

          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {employees.map((employee) => (
          <tr key={employee.id}>
            <td>{employee.employee_code}</td>

            <td>{employee.full_name}</td>

            <td>{employee.email}</td>

            <td>{employee.departments?.department_name}</td>

            <td>{employee.designations?.designation_name}</td>

            <td>{employee.status}</td>

            <td>
              <button onClick={() => onEdit(employee)}>Edit</button>

              <button
                style={{ marginLeft: 10 }}
                onClick={() => onDelete(employee)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EmployeeTable;
