import { useState } from "react";
import "./NotificationDropdown.css";

const notifications = [
  {
    id: 1,
    title: "New Company Query",
    message: "Rahul Sharma posted a new query.",
    time: "2 min ago",
  },
  {
    id: 2,
    title: "Community Post",
    message: "Tarun Kumar created a new community post.",
    time: "15 min ago",
  },
  {
    id: 3,
    title: "Announcement",
    message: "Administrator published an announcement.",
    time: "1 hour ago",
  },
];

const NotificationDropdown = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="notification-wrapper">
      <button
        className="notification-button"
        onClick={() => setOpen(!open)}
      >
        🔔
        <span className="notification-count">
          {notifications.length}
        </span>
      </button>

      {open && (
        <div className="notification-dropdown">
          <h3>Notifications</h3>

          {notifications.map((item) => (
            <div
              key={item.id}
              className="notification-item"
            >
              <strong>{item.title}</strong>

              <p>{item.message}</p>

              <small>{item.time}</small>
            </div>
          ))}

          <button className="view-all">
            View All
          </button>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;