const DepartmentTable = ({ departments, onEdit, onDelete }) => {
  return (
    <table border="1" cellPadding="10" width="100%">
      <thead>
        <tr>
          <th>Name</th>

          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {departments.map((department) => (
          <tr key={department.id}>
            <td>{department.department_name}</td>

            <td>
              <button onClick={() => onEdit(department)}>Edit</button>

              <button
                style={{ marginLeft: 10 }}
                onClick={() => onDelete(department)}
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

export default DepartmentTable;
