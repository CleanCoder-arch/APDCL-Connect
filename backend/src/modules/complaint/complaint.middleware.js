import { useEffect, useState } from "react";

import { getDepartments } from "../../api/department.api";
import { getComplaintCategories } from "../../api/complaint.api";

const ComplaintFilters = ({ filters, setFilters }) => {

    const [departments, setDepartments] = useState([]);

    const [categories, setCategories] = useState([]);

    useEffect(() => {

        const loadFilters = async () => {

            try {

                const [departmentRes, categoryRes] =
                    await Promise.all([
                        getDepartments(),
                        getComplaintCategories()
                    ]);

                setDepartments(
                    departmentRes.data.data.departments || []
                );

                setCategories(
                    categoryRes.data.data || []
                );

            } catch (err) {

                console.error(err);

            }

        };

        loadFilters();

    }, []);

    return (

        <div
            style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 15,
                marginBottom: 25
            }}
        >

            {/* Search */}

            <input
                placeholder="Search complaint..."
                value={filters.search}
                onChange={(e) =>
                    setFilters(prev => ({
                        ...prev,
                        search: e.target.value,
                        page: 1
                    }))
                }
            />

            {/* Status */}

            <select
                value={filters.status}
                onChange={(e) =>
                    setFilters(prev => ({
                        ...prev,
                        status: e.target.value,
                        page: 1
                    }))
                }
            >

                <option value="">
                    All Status
                </option>

                <option value="PENDING">
                    PENDING
                </option>

                <option value="ASSIGNED">
                    ASSIGNED
                </option>

                <option value="IN_PROGRESS">
                    IN PROGRESS
                </option>

                <option value="RESOLVED">
                    RESOLVED
                </option>

                <option value="REJECTED">
                    REJECTED
                </option>

            </select>

            {/* Priority */}

            <select
                value={filters.priority}
                onChange={(e) =>
                    setFilters(prev => ({
                        ...prev,
                        priority: e.target.value,
                        page: 1
                    }))
                }
            >

                <option value="">
                    All Priority
                </option>

                <option value="LOW">
                    LOW
                </option>

                <option value="MEDIUM">
                    MEDIUM
                </option>

                <option value="HIGH">
                    HIGH
                </option>

                <option value="CRITICAL">
                    CRITICAL
                </option>

            </select>

            {/* Department */}

            <select
                value={filters.department}
                onChange={(e) =>
                    setFilters(prev => ({
                        ...prev,
                        department: e.target.value,
                        page: 1
                    }))
                }
            >

                <option value="">
                    All Departments
                </option>

                {departments.map((department) => (

                    <option
                        key={department.id}
                        value={department.id}
                    >
                        {department.department_name}
                    </option>

                ))}

            </select>

            {/* Category */}

            <select
                value={filters.category}
                onChange={(e) =>
                    setFilters(prev => ({
                        ...prev,
                        category: e.target.value,
                        page: 1
                    }))
                }
            >

                <option value="">
                    All Categories
                </option>

                {categories.map((category) => (

                    <option
                        key={category.id}
                        value={category.id}
                    >
                        {category.category_name}
                    </option>

                ))}

            </select>

        </div>

    );

};

export default ComplaintFilters;