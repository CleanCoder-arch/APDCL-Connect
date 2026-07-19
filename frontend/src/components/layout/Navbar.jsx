import "./Navbar.css";
import { useAuth } from "../../hooks/useAuth";
import { useLocation } from "react-router-dom";

import {
  FaSearch,
  FaBell,
  FaUserCircle,
} from "react-icons/fa";

const Navbar = () => {
  const { user } = useAuth();
  const location = useLocation();

  // Page titles based on current route
  const pageTitles = {
    "/dashboard": "Dashboard",
    "/employees": "Employees",
    "/departments": "Departments",
    "/designations": "Designations",
    "/roles": "Roles",
    "/complaints": "Complaints",
    "/analytics": "Analytics",
    "/settings": "Settings",
  };

  const currentPage =
    pageTitles[location.pathname] || "APDCL Connect";

  return (
    <div className="navbar">

      {/* Left Side */}
      <div>
        <h2
          style={{
            color: "#1e293b",
            fontWeight: 700,
          }}
        >
          {currentPage}
        </h2>
      </div>

      {/* Right Side */}
      <div className="navbar-right">

        {/* Search */}
        <div className="search-box">
          <FaSearch color="#64748b" />

          <input
            type="text"
            placeholder="Search..."
          />
        </div>

        {/* Notification */}
        <FaBell
          className="icon"
          size={20}
        />

        {/* User Profile */}
        <div className="profile">

          <FaUserCircle
            size={38}
            color="#2563eb"
          />

          <div>
            <h4>
              {user?.fullName || "User"}
            </h4>

            <p>
              {user?.role || ""}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Navbar;