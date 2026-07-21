import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// APDCL Logo
import apdclLogo from "../assets/images/9826d3e0-5464-4931-bd45-502e02519981.jpg";

// Login Page CSS
import "../styles/Login.css";

const Login = () => {
  const navigate = useNavigate();

  const {
    login,
    user,
    isAuthenticated,
    loading,
  } = useAuth();

  const [employeeCode, setEmployeeCode] = useState("");
  const [password, setPassword] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // ==========================================
  // Redirect already logged-in users by role
  // ==========================================
  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated || !user) return;

    const role = user.role?.toLowerCase();

    if (role === "admin") {
      navigate("/dashboard", {
        replace: true,
      });
    } else if (role === "employee") {
      navigate("/employee/dashboard", {
        replace: true,
      });
    }
  }, [
    isAuthenticated,
    user,
    loading,
    navigate,
  ]);

  // ==========================================
  // Login Handler
  // ==========================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoggingIn(true);

      const data = await login({
        employeeCode,
        password,
      });

      const loggedInUser = data.data.user;

      if (!loggedInUser) {
        throw new Error(
          "User information not found in login response"
        );
      }

      const role =
        loggedInUser.role?.toLowerCase();

      // ADMIN LOGIN
      if (role === "admin") {
        navigate("/dashboard", {
          replace: true,
        });

        return;
      }

      // EMPLOYEE LOGIN
      if (role === "employee") {
        navigate("/employee/dashboard", {
          replace: true,
        });

        return;
      }

      alert(
        "Your account does not have a valid role. Please contact the administrator."
      );

    } catch (err) {
      console.error("Login Error:", err);

      alert(
        err.response?.data?.message ||
          err.message ||
          "Invalid Employee Code or Password"
      );
    } finally {
      setLoggingIn(false);
    }
  };

  // ==========================================
  // Auth Loading
  // ==========================================
  if (loading) {
    return (
      <div className="login-loading">
        <div className="login-spinner"></div>
        <p>Loading APDCL Connect...</p>
      </div>
    );
  }

  // ==========================================
  // Login UI
  // ==========================================
  return (
    <div className="login-page">

      {/* Decorative Background */}
      <div className="login-bg-circle circle-one"></div>
      <div className="login-bg-circle circle-two"></div>

      <div className="login-container">

        {/* =====================================
            LEFT SECTION
        ====================================== */}

        <div className="login-brand-section">

          <div className="brand-content">

            <div className="brand-logo-wrapper">
              <img
                src={apdclLogo}
                alt="APDCL Logo"
                className="brand-logo"
              />
            </div>

            <h1>APDCL Connect</h1>

            <p className="brand-subtitle">
              Employee Communication & Engagement Platform
            </p>

            <div className="brand-divider"></div>

            <p className="brand-description">
              A centralized platform for APDCL employees
              to connect, communicate, collaborate and
              participate in organizational discussions.
            </p>

          </div>

          <div className="brand-footer">
            Assam Power Distribution Company Limited
          </div>

        </div>


        {/* =====================================
            LOGIN FORM SECTION
        ====================================== */}

        <div className="login-form-section">

          <form
            className="login-card"
            onSubmit={handleSubmit}
          >

            {/* Mobile Logo */}
            <div className="mobile-logo">
              <img
                src={apdclLogo}
                alt="APDCL Logo"
              />
            </div>

            <div className="login-header">
              <h2>Welcome Back</h2>

              <p>
                Sign in to continue to APDCL Connect
              </p>
            </div>


            {/* Employee Code */}

            <div className="form-group">

              <label htmlFor="employeeCode">
                Employee ID
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  👤
                </span>

                <input
                  id="employeeCode"
                  type="text"
                  placeholder="Enter your Employee ID"
                  value={employeeCode}
                  onChange={(e) =>
                    setEmployeeCode(e.target.value)
                  }
                  required
                  disabled={loggingIn}
                  autoComplete="username"
                />

              </div>

            </div>


            {/* Password */}

            <div className="form-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  🔒
                </span>

                <input
                  id="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                  disabled={loggingIn}
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(
                      (previous) => !previous
                    )
                  }
                  disabled={loggingIn}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>


            {/* Login Button */}

            <button
              type="submit"
              className="login-button"
              disabled={loggingIn}
            >
              {loggingIn ? (
                <>
                  <span className="button-spinner"></span>
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>


            {/* Security Message */}

            <div className="security-message">
              🔐 Secure access for authorized APDCL
              employees only
            </div>

          </form>

          <p className="login-copyright">
            © {new Date().getFullYear()} Assam Power
            Distribution Company Limited
          </p>

        </div>

      </div>

    </div>
  );
};

export default Login;