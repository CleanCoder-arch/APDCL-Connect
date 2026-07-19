import { useState } from "react";

import useProfile from "../hooks/useProfile";
import ProfileCard from "../components/settings/ProfileCard";
import ChangePasswordModal from "../components/settings/ChangePasswordModal";

const Settings = () => {
  const { profile, loading } = useProfile();

  const [openPassword, setOpenPassword] = useState(false);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1
        style={{
          marginBottom: 30,
        }}
      >
        Settings
      </h1>

      <ProfileCard profile={profile} />

      <div
        style={{
          display: "flex",
          gap: 15,
          marginTop: 25,
        }}
      >
        <button
          style={{
            padding: "12px 25px",
            border: "none",
            borderRadius: 8,
            background: "#2563eb",
            color: "#fff",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Edit Profile
        </button>

        <button
          onClick={() => setOpenPassword(true)}
          style={{
            padding: "12px 25px",
            border: "none",
            borderRadius: 8,
            background: "#16a34a",
            color: "#fff",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Change Password
        </button>
      </div>

      <ChangePasswordModal
        open={openPassword}
        onClose={() => setOpenPassword(false)}
      />
    </div>
  );
};

export default Settings;