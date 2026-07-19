import { useAuth } from "../../context/AuthContext";
import { Bell, UserCircle } from "lucide-react";

import "./EmployeeNavbar.css";

const EmployeeNavbar = () => {
  const { user } = useAuth();

  return (
    <header className="employee-navbar">

      <div>
        <h2>Employee Portal</h2>
      </div>

      <div className="employee-navbar-right">

        <Bell
          size={21}
          className="employee-notification"
        />

        <UserCircle
          size={38}
          color="#2563eb"
        />

        <div className="employee-user-info">

          <h4>
            {user?.fullName || "Employee"}
          </h4>

          <p>
            {user?.role || "Employee"}
          </p>

        </div>

      </div>

    </header>
  );
};

export default EmployeeNavbar;