const DepartmentFilters = ({ filters, setFilters }) => {
  return (
    <div
      style={{
        display: "flex",
        gap: 15,
        marginBottom: 25,
      }}
    >
      <input
        placeholder="Search department..."
        value={filters.search}
        onChange={(e) =>
          setFilters((prev) => ({
            ...prev,
            search: e.target.value,
            page: 1,
          }))
        }
      />
    </div>
  );
};

export default DepartmentFilters;
