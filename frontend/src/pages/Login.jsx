import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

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

      // login() returns response.data
      // Therefore:
      // data = {
      //   success: true,
      //   data: {
      //     token: "...",
      //     user: {...}
      //   }
      // }

      const loggedInUser = data.data.user;

      if (!loggedInUser) {
        throw new Error(
          "User information not found in login response"
        );
      }

      const role =
        loggedInUser.role?.toLowerCase();

      // ========================================
      // ADMIN LOGIN
      // ========================================
      if (role === "admin") {
        navigate("/dashboard", {
          replace: true,
        });

        return;
      }

      // ========================================
      // EMPLOYEE LOGIN
      // ========================================
      if (role === "employee") {
        navigate("/employee/dashboard", {
          replace: true,
        });

        return;
      }

      // ========================================
      // UNKNOWN ROLE
      // ========================================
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
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#f4f6f9",
        }}
      >
        <h2>Loading...</h2>
      </div>
    );
  }

  // ==========================================
  // Login UI
  // ==========================================
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f6f9",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: 350,
          background: "#fff",
          padding: 30,
          borderRadius: 10,
          boxShadow:
            "0 10px 30px rgba(0,0,0,.1)",
        }}
      >
        <h2>APDCL Connect</h2>

        {/* Employee Code */}

        <input
          type="text"
          placeholder="Employee Code"
          value={employeeCode}
          onChange={(e) =>
            setEmployeeCode(e.target.value)
          }
          required
          disabled={loggingIn}
          style={{
            width: "100%",
            padding: 12,
            marginTop: 20,
            boxSizing: "border-box",
          }}
        />

        {/* Password */}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
          disabled={loggingIn}
          style={{
            width: "100%",
            padding: 12,
            marginTop: 15,
            boxSizing: "border-box",
          }}
        />

        {/* Login Button */}

        <button
          type="submit"
          disabled={loggingIn}
          style={{
            width: "100%",
            marginTop: 20,
            padding: 12,
            cursor: loggingIn
              ? "not-allowed"
              : "pointer",
          }}
        >
          {loggingIn
            ? "Logging in..."
            : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;