const DepartmentPagination = ({
  pagination,
  filters,
  setFilters,
}) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: 20,
      }}
    >
      <span>
        Showing Page {pagination.page} of{" "}
        {pagination.totalPages} ({pagination.total} Departments)
      </span>

      <div>
        <button
          disabled={pagination.page === 1}
          onClick={() =>
            setFilters((prev) => ({
              ...prev,
              page: prev.page - 1,
            }))
          }
        >
          Previous
        </button>

        <button
          disabled={
            pagination.page === pagination.totalPages
          }
          onClick={() =>
            setFilters((prev) => ({
              ...prev,
              page: prev.page + 1,
            }))
          }
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default DepartmentPagination;