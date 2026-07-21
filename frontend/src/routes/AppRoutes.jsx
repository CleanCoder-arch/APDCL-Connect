import { Routes, Route, Navigate } from "react-router-dom";

// ===============================
// ADMIN PAGES
// ===============================

import Dashboard from "../pages/Dashboard";
import Employees from "../pages/Employees";
import Departments from "../pages/Departments";
import Roles from "../pages/Roles";
import Complaints from "../pages/Complaints";
import Analytics from "../pages/Analytics";
import Settings from "../pages/Settings";

// ===============================
// AUTH
// ===============================

import Login from "../pages/Login";

// ===============================
// EMPLOYEE PAGES
// ===============================

import EmployeeDashboard from "../pages/EmployeeDashboard";

// ===============================
// LAYOUTS
// ===============================

import DashboardLayout from "../layouts/DashboardLayout";
import EmployeeLayout from "../layouts/EmployeeLayout";

// ===============================
// ROUTE GUARDS
// ===============================

import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoutes";

import RaiseComplaint from "../pages/RaiseComplaint";

import MyComplaints from "../pages/MyComplaints";

import ComplaintDetails from "../pages/ComplaintDetails";

import EmployeeFeed from "../pages/EmployeeFeed";

import CommunityFeed from "../pages/CommunityFeed";

import AdminCommunityFeed from "../pages/AdminCommunityFeed";

import EmployeeProfile from "../pages/EmployeeProfile";

import DepartmentDashboard from "../pages/DepartmentDashboard";

const AppRoutes = () => {
  return (
    <Routes>
      {/* =========================
          PUBLIC ROUTES
      ========================== */}

      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />

      {/* =========================
          ADMIN ROUTES
      ========================== */}

      <Route
        element={
          <ProtectedRoute>
            <RoleRoute allowedRole="Admin">
              <DashboardLayout />
            </RoleRoute>
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/employees" element={<Employees />} />

        <Route path="/departments" element={<DepartmentDashboard />} />

        <Route path="/departments/manage" element={<Departments />} />

        <Route path="/roles" element={<Roles />} />

        <Route path="/complaints" element={<Complaints />} />

        <Route path="/analytics" element={<Analytics />} />

        <Route path="/settings" element={<Settings />} />

        <Route path="/community" element={<AdminCommunityFeed />} />
      </Route>

      {/* =========================
          EMPLOYEE ROUTES
      ========================== */}

      <Route
        element={
          <ProtectedRoute>
            <RoleRoute allowedRole="Employee">
              <EmployeeLayout />
            </RoleRoute>
          </ProtectedRoute>
        }
      >
        <Route path="/employee/dashboard" element={<EmployeeDashboard />} />

        <Route path="/employee/feed" element={<CommunityFeed />} />

        <Route path="/employee/complaints" element={<MyComplaints />} />

        <Route path="/employee/complaints/new" element={<RaiseComplaint />} />

        <Route path="/employee/complaints/:id" element={<ComplaintDetails />} />

        <Route path="/employee/profile" element={<EmployeeProfile />} />
      </Route>

      {/* =========================
          UNKNOWN ROUTE
      ========================== */}

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;
