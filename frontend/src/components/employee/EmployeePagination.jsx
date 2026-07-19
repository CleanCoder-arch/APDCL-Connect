const EmployeePagination = ({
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
                marginTop: 25,
            }}
        >

            <p>
                Showing Page {pagination.page} of {pagination.totalPages}
                {" "}
                ({pagination.total} Employees)
            </p>

            <div>

                <button
                    disabled={pagination.page === 1}
                    onClick={() =>
                        setFilters(prev => ({
                            ...prev,
                            page: prev.page - 1,
                        }))
                    }
                >
                    Previous
                </button>

                <button
                    style={{ marginLeft: 10 }}
                    disabled={pagination.page === pagination.totalPages}
                    onClick={() =>
                        setFilters(prev => ({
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

export default EmployeePagination;