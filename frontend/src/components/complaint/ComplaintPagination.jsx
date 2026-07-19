const ComplaintPagination = ({
    pagination,
    filters,
    setFilters,
}) => {

    const handlePrevious = () => {

        if (pagination.page === 1) return;

        setFilters(prev => ({
            ...prev,
            page: prev.page - 1
        }));

    };

    const handleNext = () => {

        if (pagination.page === pagination.totalPages) return;

        setFilters(prev => ({
            ...prev,
            page: prev.page + 1
        }));

    };

    return (

        <div
            style={{
                marginTop: 20,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}
        >

            <div>

                Showing Page

                <strong> {pagination.page} </strong>

                of

                <strong> {pagination.totalPages} </strong>

                ({pagination.total} Complaints)

            </div>

            <div
                style={{
                    display: "flex",
                    gap: 10
                }}
            >

                <button
                    disabled={pagination.page === 1}
                    onClick={handlePrevious}
                >
                    Previous
                </button>

                <button
                    disabled={
                        pagination.page === pagination.totalPages
                    }
                    onClick={handleNext}
                >
                    Next
                </button>

            </div>

        </div>

    );

};

export default ComplaintPagination;