const Card = ({ title, value, color }) => {

  return (

    <div
      style={{
        background: "#fff",
        borderRadius: "12px",
        padding: "24px",
        boxShadow: "0 3px 10px rgba(0,0,0,.08)",
        borderLeft: `6px solid ${color}`,
      }}
    >
      <h3
        style={{
          margin: 0,
          color: "#64748b",
          fontSize: "15px",
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          marginTop: "15px",
          color: "#172033",
        }}
      >
        {value}
      </h1>
    </div>

  );

};

const DepartmentSummaryCards = ({ summary }) => {

  return (

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(220px,1fr))",
        gap: "20px",
        marginBottom: "35px",
      }}
    >

      <Card
        title="Departments"
        value={summary.totalDepartments}
        color="#2563eb"
      />

      <Card
        title="Employees"
        value={summary.totalEmployees}
        color="#0ea5e9"
      />

      <Card
        title="Active Employees"
        value={summary.activeEmployees}
        color="#22c55e"
      />

      <Card
        title="Inactive Employees"
        value={summary.inactiveEmployees}
        color="#ef4444"
      />

    </div>

  );

};

export default DepartmentSummaryCards;