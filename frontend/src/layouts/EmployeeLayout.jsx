import { Outlet } from "react-router-dom";

import EmployeeSidebar from "../components/employee/EmployeeSidebar";
import EmployeeNavbar from "../components/employee/EmployeeNavbar";

import "./EmployeeLayout.css";

const EmployeeLayout = () => {
  return (
    <div className="employee-layout">

      <EmployeeSidebar />

      <div className="employee-main">

        <EmployeeNavbar />

        <div className="employee-content">
          <Outlet />
        </div>

      </div>

    </div>
  );
};

export default EmployeeLayout;