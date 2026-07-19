const DesignationTable = ({
  designations = [],
  onEdit,
  onDelete,
}) => {
  return (
    <table border="1" cellPadding="10" width="100%">
      <thead>
        <tr>
          <th>Designation Name</th>

          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {designations.map((designation) => (
          <tr key={designation.id}>
            <td>{designation.designation_name}</td>

            <td>
              <button
                onClick={() => onEdit(designation)}
              >
                Edit
              </button>

              <button
                style={{ marginLeft: 10 }}
                onClick={() => onDelete(designation)}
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

export default DesignationTable;