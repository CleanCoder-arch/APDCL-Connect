import "./Settings.css";

const ProfileCard = ({ profile }) => {
  return (
    <div className="settings-card">
      <div className="card-header">
        <h2>👤 Profile Information</h2>
      </div>

      <div className="profile-grid">
        <div>
          <label>Employee Code</label>
          <p>{profile.employee_code}</p>
        </div>

        <div>
          <label>Full Name</label>
          <p>{profile.full_name}</p>
        </div>

        <div>
          <label>Email</label>
          <p>{profile.email}</p>
        </div>

        <div>
          <label>Phone</label>
          <p>{profile.phone || "N/A"}</p>
        </div>

        <div>
          <label>Department</label>
          <p>{profile.departments?.department_name}</p>
        </div>

        <div>
          <label>Designation</label>
          <p>{profile.designations?.designation_name}</p>
        </div>

        <div>
          <label>Role</label>
          <p>{profile.roles?.role_name}</p>
        </div>

        <div>
          <label>Status</label>

          <span
            className={
              profile.status === "ACTIVE"
                ? "status-active"
                : "status-inactive"
            }
          >
            {profile.status}
          </span>
        </div>
      </div>

      <button className="primary-btn">
        Edit Profile
      </button>
    </div>
  );
};

export default ProfileCard;