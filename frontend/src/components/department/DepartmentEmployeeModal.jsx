import { useMemo, useState } from "react";
import { X, Search, Users } from "lucide-react";

import useDepartmentEmployees from "../../hooks/useDepartmentEmployees";

const DepartmentEmployeeModal = ({
  open,
  department,
  onClose,
}) => {

  const [search, setSearch] = useState("");

  const {
    employees,
    loading,
    error,
  } = useDepartmentEmployees(
    department?.id,
    open
  );

  const filteredEmployees = useMemo(() => {

    if (!search) return employees;

    return employees.filter((emp) =>

      emp.full_name
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||

      emp.employee_code
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||

      emp.designations?.designation_name
        ?.toLowerCase()
        .includes(search.toLowerCase())

    );

  }, [employees, search]);

  if (!open) return null;

  return (

    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15,23,42,.55)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999,
      }}
    >

      <div
        style={{
          width: "1000px",
          maxWidth: "95%",
          maxHeight: "90vh",
          background: "#fff",
          borderRadius: 12,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >

        {/* Header */}

        <div
          style={{
            padding: 25,
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >

          <div>

            <h2
              style={{
                margin: 0,
                color: "#172033",
              }}
            >
              {department?.department_name}
            </h2>

            <p
              style={{
                marginTop: 6,
                color: "#64748b",
              }}
            >
              Department Employees
            </p>

          </div>

          <button
            onClick={onClose}
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            <X size={24}/>
          </button>

        </div>

        {/* Search */}

        <div
          style={{
            padding: 20,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >

          <div
            style={{
              position: "relative",
              width: 320,
            }}
          >

            <Search
              size={18}
              style={{
                position: "absolute",
                left: 12,
                top: 12,
                color: "#64748b",
              }}
            />

            <input
              value={search}
              onChange={(e)=>
                setSearch(e.target.value)
              }
              placeholder="Search employee..."
              style={{
                width: "100%",
                padding: "11px 14px 11px 40px",
                borderRadius: 8,
                border: "1px solid #d1d5db",
              }}
            />

          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: "#475569",
            }}
          >
            <Users size={18}/>
            <strong>
              {filteredEmployees.length}
            </strong>
          </div>

        </div>

        {/* Table */}

        <div
          style={{
            flex: 1,
            overflow: "auto",
            padding: "0 20px 20px",
          }}
        >

          {loading && (
            <h3>Loading Employees...</h3>
          )}

          {error && (
            <h3>{error}</h3>
          )}

          {!loading &&
          filteredEmployees.length===0 && (

            <div
              style={{
                padding: 60,
                textAlign: "center",
                color: "#64748b",
              }}
            >
              No employees found.
            </div>

          )}

          {!loading &&
          filteredEmployees.length>0 && (

            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
              }}
            >

              <thead>

                <tr
                  style={{
                    background: "#f8fafc",
                  }}
                >

                  <th style={th}>Employee Code</th>

                  <th style={th}>Employee Name</th>

                  <th style={th}>Designation</th>

                  <th style={th}>Role</th>

                  <th style={th}>Status</th>

                </tr>

              </thead>

              <tbody>

                {filteredEmployees.map(emp=>(

                  <tr key={emp.id}>

                    <td style={td}>
                      {emp.employee_code}
                    </td>

                    <td style={td}>
                      {emp.full_name}
                    </td>

                    <td style={td}>
                      {emp.designations?.designation_name}
                    </td>

                    <td style={td}>
                      {emp.roles?.role_name}
                    </td>

                    <td style={td}>

                      <span
                        style={{
                          padding:"5px 12px",
                          borderRadius:20,
                          fontSize:13,
                          color:"#fff",
                          background:
                          emp.status==="ACTIVE"
                          ?"#22c55e"
                          :"#ef4444"
                        }}
                      >
                        {emp.status}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          )}

        </div>

      </div>

    </div>

  );

};

const th={
  textAlign:"left",
  padding:"14px",
  borderBottom:"1px solid #e2e8f0",
  color:"#475569",
  fontWeight:600,
  fontSize:14
};

const td={
  padding:"14px",
  borderBottom:"1px solid #f1f5f9",
  fontSize:14
};

export default DepartmentEmployeeModal;