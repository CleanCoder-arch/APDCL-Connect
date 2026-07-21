import {
  Building2,
  Users,
  CircleCheck,
  CircleX,
  ArrowRight,
} from "lucide-react";

const DepartmentCard = ({ department, onViewEmployees }) => {
  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: "14px",
        padding: "24px",
        boxShadow: "0 6px 18px rgba(0,0,0,.08)",
        transition: ".25s",
        border: "1px solid #e2e8f0",
      }}
    >
      {/* Header */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <Building2 size={28} color="#2563eb" />

        <div>
          <h3
            style={{
              margin: 0,
              color: "#172033",
            }}
          >
            {department.department_name}
          </h3>

          <small
            style={{
              color: "#64748b",
            }}
          >
            Department
          </small>
        </div>
      </div>

      {/* Stats */}

      <div
        style={{
          display: "grid",
          gap: "14px",
        }}
      >
        <Stat
          icon={<Users size={18} />}
          label="Employees"
          value={department.employee_count}
          color="#2563eb"
        />

        <Stat
          icon={<CircleCheck size={18} />}
          label="Active"
          value={department.active}
          color="#16a34a"
        />

        <Stat
          icon={<CircleX size={18} />}
          label="Inactive"
          value={department.inactive}
          color="#dc2626"
        />
      </div>

      <button
        onClick={() => onViewEmployees(department)}
        style={{
          marginTop: "22px",
          width: "100%",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          padding: "12px",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "600",

          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "8px",
        }}
      >
        View Employees

        <ArrowRight size={18} />
      </button>
    </div>
  );
};

const Stat = ({
  icon,
  label,
  value,
  color,
}) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        color,
      }}
    >
      {icon}

      {label}
    </div>

    <strong>{value}</strong>
  </div>
);

export default DepartmentCard;