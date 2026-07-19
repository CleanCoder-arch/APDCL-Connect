import { useAuth } from "../context/AuthContext";

const EmployeeDashboard = () => {
  const { user } = useAuth();

  return (
    <div>

      <h1
        style={{
          color: "#1e293b",
          marginBottom: "8px",
        }}
      >
        Employee Dashboard
      </h1>

      <p
        style={{
          color: "#64748b",
          marginBottom: "30px",
        }}
      >
        Welcome back, {user?.fullName || "Employee"}
      </p>

      <div
        style={{
          background: "#ffffff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
        }}
      >

        <h2>Welcome to APDCL Connect</h2>

        <p
          style={{
            marginTop: "10px",
            color: "#64748b",
          }}
        >
          From here you can raise complaints, track their status,
          and manage your profile.
        </p>

      </div>

    </div>
  );
};


export default EmployeeDashboard;