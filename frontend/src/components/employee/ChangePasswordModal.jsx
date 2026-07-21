import { useState, useEffect } from "react";
import { Eye, EyeOff, CheckCircle2, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { changePassword } from "../../api/auth.api";

import {
  validatePassword,
  getPasswordStrength,
} from "../../utils/passwordValidator";

import "./ChangePasswordModal.css";

const ChangePasswordModal = ({ open, onClose }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !saving) {
        resetForm();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, saving]);

  if (!open) return null;

  const validation = validatePassword(form.newPassword);

  const strength = getPasswordStrength(form.newPassword);

  const handleChange = (e) => {
    setError("");

    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    setError("");
    setSuccess("");

    if (!form.currentPassword) {
      return setError("Current password is required.");
    }

    if (!validation.isValid) {
      return setError("Please create a stronger password.");
    }

    if (form.newPassword !== form.confirmPassword) {
      return setError("Passwords do not match.");
    }

    if (form.currentPassword === form.newPassword) {
      return setError(
        "New password cannot be the same as the current password.",
      );
    }

    {
      form.currentPassword &&
        form.newPassword &&
        form.currentPassword === form.newPassword && (
          <div className="password-error">
            New password must be different from your current password.
          </div>
        );
    }

    try {
      setSaving(true);

      await changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });

      setSuccess("Password updated successfully. Redirecting to login...");

      setTimeout(() => {
        logout();
        navigate("/login", { replace: true });
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to change password.");
    } finally {
      setSaving(false);
    }
  };

  const toggleVisibility = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const resetForm = () => {
    setForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setError("");
    setSuccess("");

    setShowPassword({
      current: false,
      new: false,
      confirm: false,
    });
  };

  const handleClose = () => {
    if (saving) return;

    resetForm();
    onClose();
  };

  // submit logic will be added next

  return (
    <div className="password-modal-overlay">
      <div className="password-modal">
        <h2>Change Password</h2>

        <p>Choose a strong password to keep your account secure.</p>

        {/* Current Password */}
        <div className="password-group">
          <label>Current Password</label>

          <div className="password-input-wrapper">
            <input
              className="password-input"
              type={showPassword.current ? "text" : "password"}
              name="currentPassword"
              value={form.currentPassword}
              onChange={handleChange}
              placeholder="Enter current password"
            />

            <button
              type="button"
              className="password-eye"
              onClick={() => toggleVisibility("current")}
            >
              {showPassword.current ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* New Password */}
        <div className="password-group">
          <label>New Password</label>

          <div className="password-input-wrapper">
            <input
              className="password-input"
              type={showPassword.new ? "text" : "password"}
              name="newPassword"
              value={form.newPassword}
              onChange={handleChange}
              placeholder="Enter new password"
            />

            <button
              type="button"
              className="password-eye"
              onClick={() => toggleVisibility("new")}
            >
              {showPassword.new ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div className="password-group">
          <label>Confirm Password</label>

          <div className="password-input-wrapper">
            <input
              className="password-input"
              type={showPassword.confirm ? "text" : "password"}
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm new password"
            />

            <button
              type="button"
              className="password-eye"
              onClick={() => toggleVisibility("confirm")}
            >
              {showPassword.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Validation */}
        <div className="password-rules">
          <PasswordRule
            valid={validation.rules.minLength}
            text="Minimum 8 characters"
          />

          <PasswordRule
            valid={validation.rules.upperCase}
            text="Contains an uppercase letter"
          />

          <PasswordRule
            valid={validation.rules.lowerCase}
            text="Contains a lowercase letter"
          />

          <PasswordRule
            valid={validation.rules.number}
            text="Contains a number"
          />

          <PasswordRule
            valid={validation.rules.specialChar}
            text="Contains a special character"
          />
        </div>

        {/* Strength */}
        <div className="password-strength">
          <div className="strength-bar">
            <div
              className="strength-fill"
              style={{
                width: strength.width,
                background: strength.color,
              }}
            />
          </div>

          <div
            className="strength-label"
            style={{
              color: strength.color,
            }}
          >
            Password Strength : {strength.label}
          </div>
        </div>

        {/* Success */}
        {form.confirmPassword && (
          <div
            className={
              form.confirmPassword === form.newPassword
                ? "password-success"
                : "password-error"
            }
          >
            {form.confirmPassword === form.newPassword
              ? "✓ Passwords match"
              : "✗ Passwords do not match"}
          </div>
        )}

        {/* Error */}
        {error && <div className="password-error">{error}</div>}

        {success && <div className="password-success">{success}</div>}

        {/* Buttons */}
        <div className="password-actions">
          <button
            className="password-btn cancel"
            onClick={() => {
              resetForm();
              onClose();
            }}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            className="password-btn primary"
            disabled={
              saving ||
              !validation.isValid ||
              form.newPassword !== form.confirmPassword
            }
            onClick={handleSubmit}
          >
            {saving ? "Updating..." : "Update Password"}
          </button>
        </div>
      </div>
    </div>
  );
};

const PasswordRule = ({ valid, text }) => (
  <div className={valid ? "password-rule valid" : "password-rule invalid"}>
    {valid ? <CheckCircle2 size={16} /> : <XCircle size={16} />}

    <span>{text}</span>
  </div>
);

export default ChangePasswordModal;
