const RoleTable = ({
  roles = [],
  onEdit,
  onDelete,
}) => {
  return (
    <table border="1" cellPadding="10" width="100%">
      <thead>
        <tr>
          <th>Role Name</th>

          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {roles.map((role) => (
          <tr key={role.id}>
            <td>{role.role_name}</td>

            <td>
              <button
                onClick={() => onEdit(role)}
              >
                Edit
              </button>

              <button
                style={{ marginLeft: 10 }}
                onClick={() => onDelete(role)}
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

export default RoleTable;