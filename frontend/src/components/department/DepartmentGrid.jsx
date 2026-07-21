import DepartmentCard from "./DepartmentCard";

const DepartmentGrid = ({
  departments,
  onViewEmployees,
}) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fill,minmax(320px,1fr))",
        gap: "22px",
      }}
    >
      {departments.map((department) => (
        <DepartmentCard
          key={department.id}
          department={department}
          onViewEmployees={onViewEmployees}
        />
      ))}
    </div>
  );
};

export default DepartmentGrid;