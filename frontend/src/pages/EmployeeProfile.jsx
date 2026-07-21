import { useEffect, useState } from "react";

import { getMyProfile } from "../api/employee.api";

import ChangePasswordModal from "../components/employee/ChangePasswordModal";

const EmployeeProfile = () => {
  const [profile, setProfile] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [openPasswordModal, setOpenPasswordModal] = useState(false);

  // ==========================================
  // LOAD PROFILE
  // ==========================================

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);

        setError("");

        const response = await getMyProfile();

        setProfile(response.data.data);
      } catch (err) {
        console.error("Unable to load profile:", err);

        setError(err.response?.data?.message || "Unable to load profile");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return <h2>Loading Profile...</h2>;
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div>
        <h2>Unable to load profile</h2>

        <p>{error}</p>
      </div>
    );
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <div>
      {/* PAGE HEADER */}

      <div
        style={{
          marginBottom: "30px",
        }}
      >
        <h1
          style={{
            color: "#1e293b",
            marginBottom: "5px",
          }}
        >
          My Profile
        </h1>

        <p
          style={{
            color: "#64748b",
          }}
        >
          View your employee account information.
        </p>
      </div>

      {/* PROFILE CARD */}

      <div
        style={{
          background: "#ffffff",
          padding: "30px",
          borderRadius: "10px",
          border: "1px solid #e2e8f0",
          maxWidth: "800px",
        }}
      >
        {/* EMPLOYEE NAME */}

        <div
          style={{
            marginBottom: "30px",
            paddingBottom: "20px",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <h2
            style={{
              marginBottom: "5px",
            }}
          >
            {profile?.full_name || "Employee"}
          </h2>

          <p
            style={{
              color: "#64748b",
            }}
          >
            {profile?.employee_code || "N/A"}
          </p>
        </div>

        {/* PROFILE INFORMATION */}

        <ProfileRow label="Employee Code" value={profile?.employee_code} />

        <ProfileRow label="Full Name" value={profile?.full_name} />

        <ProfileRow label="Email" value={profile?.email} />

        <ProfileRow label="Phone" value={profile?.phone} />

        <ProfileRow
          label="Department"
          value={profile?.departments?.department_name}
        />

        <ProfileRow
          label="Designation"
          value={profile?.designations?.designation_name}
        />

        <ProfileRow label="Role" value={profile?.roles?.role_name} />

        <ProfileRow label="Account Status" value={profile?.status} />

        <hr
          style={{
            margin: "30px 0",
            border: "none",
            borderTop: "1px solid #e2e8f0",
          }}
        />

        <div>
          <h3
            style={{
              marginBottom: "10px",
              color: "#1e293b",
            }}
          >
            Security
          </h3>

          <p
            style={{
              color: "#64748b",
              marginBottom: "20px",
            }}
          >
            Change your account password regularly to keep your account secure.
          </p>

          <button
            onClick={() => setOpenPasswordModal(true)}
            style={{
              padding: "10px 18px",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Change Password
          </button>
        </div>
      </div>

      <ChangePasswordModal
        open={openPasswordModal}
        onClose={() => setOpenPasswordModal(false)}
      />
    </div>
  );
};

// ==========================================
// PROFILE ROW COMPONENT
// ==========================================

const ProfileRow = ({ label, value }) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "200px 1fr",
        padding: "15px 0",
        borderBottom: "1px solid #f1f5f9",
      }}
    >
      <strong
        style={{
          color: "#475569",
        }}
      >
        {label}
      </strong>

      <span
        style={{
          color: "#1e293b",
        }}
      >
        {value || "N/A"}
      </span>
    </div>
  );
};

export default EmployeeProfile;
