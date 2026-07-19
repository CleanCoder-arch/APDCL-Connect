import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import {
  LayoutDashboard,
  MessagesSquare,
  ClipboardList,
  PlusCircle,
  User,
  LogOut,
} from "lucide-react";

import "./EmployeeSidebar.css";

const EmployeeSidebar = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="employee-sidebar">
      <div className="employee-logo">
        <h2>⚡ APDCL</h2>
        <p>Connect</p>
      </div>

      <div className="employee-menu">
        <p className="employee-menu-title">MAIN</p>

        <NavLink
          to="/employee/dashboard"
          className={({ isActive }) =>
            isActive ? "employee-menu-item active" : "employee-menu-item"
          }
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/employee/feed"
          className={({ isActive }) =>
            isActive ? "employee-menu-item active" : "employee-menu-item"
          }
        >
          <MessagesSquare size={20} />
          <span>Community Feed</span>
        </NavLink>

        <p className="employee-menu-title">COMPLAINTS</p>

        <NavLink
          to="/employee/complaints"
          end
          className={({ isActive }) =>
            isActive ? "employee-menu-item active" : "employee-menu-item"
          }
        >
          <ClipboardList size={20} />
          <span>My Complaints</span>
        </NavLink>

        <NavLink
          to="/employee/complaints/new"
          className={({ isActive }) =>
            isActive ? "employee-menu-item active" : "employee-menu-item"
          }
        >
          <PlusCircle size={20} />
          <span>Raise Complaint</span>
        </NavLink>

        <p className="employee-menu-title">ACCOUNT</p>

        <NavLink
          to="/employee/profile"
          className={({ isActive }) =>
            isActive ? "employee-menu-item active" : "employee-menu-item"
          }
        >
          <User size={20} />
          <span>My Profile</span>
        </NavLink>
      </div>

      <button className="employee-logout" onClick={handleLogout}>
        <LogOut size={20} />
        Logout
      </button>
    </aside>
  );
};

export default EmployeeSidebar;
