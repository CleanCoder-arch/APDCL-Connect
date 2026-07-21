import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  Bell,
  UserCircle,
} from "lucide-react";

import "./EmployeeNavbar.css";

const EmployeeNavbar = () => {
  const { user } = useAuth();

  const [currentTime, setCurrentTime] = useState(new Date());
  const [notificationCount] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="employee-navbar">
      <h2 className="navbar-title">
        Employee Portal
      </h2>

      <div className="employee-navbar-right">

        <div className="navbar-clock">
          <h3>
            {currentTime.toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })}
          </h3>

          <p>
            {currentTime.toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        <div className="notification-wrapper">
          <Bell
            size={24}
            className="employee-notification"
          />

          {notificationCount > 0 && (
            <span className="notification-badge">
              {notificationCount}
            </span>
          )}
        </div>

        <UserCircle
          size={42}
          color="#3152F2"
        />

        <div className="employee-user-info">
          <h4>{user?.fullName}</h4>
          <p>{user?.role}</p>
        </div>

      </div>
    </header>
  );
};

export default EmployeeNavbar;