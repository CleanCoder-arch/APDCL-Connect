const DesignationPagination = ({
  pagination,
  filters,
  setFilters,
}) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 20,
      }}
    >
      <span>
        Page {pagination.page} of {pagination.totalPages}
        {" "}({pagination.total} Designations)
      </span>

      <div
        style={{
          display: "flex",
          gap: 10,
        }}
      >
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
            pagination.page === pagination.totalPages ||
            pagination.totalPages === 0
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

export default DesignationPagination;