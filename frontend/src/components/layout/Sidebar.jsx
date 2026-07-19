import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import {
  LayoutDashboard,
  Users,
  Building2,
  Briefcase,
  Shield,
  ClipboardList,
  BarChart3,
  Settings,
  LogOut,
  MessageSquare,
} from "lucide-react";

import "./Sidebar.css";

// ===============================
// ADMIN SIDEBAR MENU
// ===============================

const menu = [
  {
    title: "MAIN",
    items: [
      {
        name: "Dashboard",
        icon: LayoutDashboard,
        path: "/dashboard",
      },
    ],
  },

  {
    title: "ORGANIZATION",
    items: [
      {
        name: "Employees",
        icon: Users,
        path: "/employees",
      },
      {
        name: "Departments",
        icon: Building2,
        path: "/departments",
      },
      {
        name: "Designations",
        icon: Briefcase,
        path: "/designations",
      },
      {
        name: "Roles",
        icon: Shield,
        path: "/roles",
      },
    ],
  },

  {
    title: "COMPLAINTS",
    items: [
      {
        name: "Complaints",
        icon: ClipboardList,
        path: "/complaints",
      },
    ],
  },

  // ===============================
  // COMMUNITY MANAGEMENT
  // ===============================

  {
    title: "COMMUNITY",
    items: [
      {
        name: "Community",
        icon: MessageSquare,
        path: "/community",
      },
    ],
  },

  {
    title: "REPORTS",
    items: [
      {
        name: "Analytics",
        icon: BarChart3,
        path: "/analytics",
      },
    ],
  },

  {
    title: "SETTINGS",
    items: [
      {
        name: "Settings",
        icon: Settings,
        path: "/settings",
      },
    ],
  },
];

// ===============================
// SIDEBAR COMPONENT
// ===============================

const Sidebar = () => {
  const navigate = useNavigate();

  const { logout } = useAuth();

  // ===============================
  // LOGOUT
  // ===============================

  const handleLogout = () => {
    logout();

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <aside className="sidebar">

      {/* ===============================
          LOGO
      =============================== */}

      <div className="logo">
        <h2>⚡ APDCL</h2>
        <p>Connect</p>
      </div>

      {/* ===============================
          MENU
      =============================== */}

      <div className="menu-wrapper">

        {menu.map((section) => (

          <div
            key={section.title}
            className="menu-section"
          >

            <p className="section-title">
              {section.title}
            </p>

            {section.items.map((item) => {

              const Icon = item.icon;

              return (

                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    isActive
                      ? "menu-item active"
                      : "menu-item"
                  }
                >

                  <Icon size={20} />

                  <span>
                    {item.name}
                  </span>

                </NavLink>

              );
            })}

          </div>

        ))}

      </div>

      {/* ===============================
          LOGOUT
      =============================== */}

      <button
        onClick={handleLogout}
        className="logout-btn"
      >
        <LogOut size={20} />

        <span>Logout</span>
      </button>

    </aside>
  );
};

export default Sidebar;