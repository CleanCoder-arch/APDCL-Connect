import { useEffect, useState } from "react";

import { getDepartments } from "../../api/department.api";
import { getRoles } from "../../api/role.api";

const EmployeeFilters = ({ filters, setFilters }) => {

    const [departments, setDepartments] = useState([]);

    const [roles, setRoles] = useState([]);

    useEffect(() => {

        const loadFilters = async () => {

            try {

                const [deptRes, roleRes] = await Promise.all([
                    getDepartments({
                        page: 1,
                        limit: 100,
                    }),
                    getRoles({
                        page: 1,
                        limit: 100,
                    }),
                ]);

                setDepartments(
                    deptRes.data.data.departments || []
                );

                setRoles(
                    roleRes.data.data.roles || []
                );

            }

            catch (err) {

                console.error(err);

            }

        };

        loadFilters();

    }, []);

    return (

        <div
            style={{
                display: "flex",
                gap: 15,
                marginBottom: 25,
            }}
        >

            {/* Search */}

            <input
                placeholder="Search employee..."
                value={filters.search}
                onChange={(e) =>
                    setFilters((prev) => ({
                        ...prev,
                        search: e.target.value,
                        page: 1,
                    }))
                }
            />

            {/* Status */}

            <select
                value={filters.status}
                onChange={(e) =>
                    setFilters((prev) => ({
                        ...prev,
                        status: e.target.value,
                        page: 1,
                    }))
                }
            >

                <option value="">All Status</option>

                <option value="ACTIVE">ACTIVE</option>

                <option value="INACTIVE">INACTIVE</option>

                <option value="SUSPENDED">SUSPENDED</option>

            </select>

            {/* Department */}

            <select
                value={filters.department}
                onChange={(e) =>
                    setFilters((prev) => ({
                        ...prev,
                        department: e.target.value,
                        page: 1,
                    }))
                }
            >

                <option value="">All Departments</option>

                {departments.map((department) => (

                    <option
                        key={department.id}
                        value={department.department_name}
                    >

                        {department.department_name}

                    </option>

                ))}

            </select>

            {/* Role */}

            <select
                value={filters.role}
                onChange={(e) =>
                    setFilters((prev) => ({
                        ...prev,
                        role: e.target.value,
                        page: 1,
                    }))
                }
            >

                <option value="">All Roles</option>

                {roles.map((role) => (

                    <option
                        key={role.id}
                        value={role.role_name}
                    >

                        {role.role_name}

                    </option>

                ))}

            </select>

        </div>

    );

};

export default EmployeeFilters;