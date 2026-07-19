import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import { Outlet } from "react-router-dom";
import "./DashboardLayout.css";

const DashboardLayout = () => {
    return (
        <div className="layout">
            <Sidebar />

            <div className="content">
                <Navbar />

                <main>
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;