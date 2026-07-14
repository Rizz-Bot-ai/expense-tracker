import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/login.css";

function ChangePassword() {
  const navigate = useNavigate();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.put("/auth/change-password", {
        currentPassword,
        newPassword,
      });

      alert("Password changed successfully. Please login again.");

localStorage.removeItem("token");
localStorage.removeItem("user");

navigate("/");

    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h1>🔒 Change Password</h1>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Current Password</label>

            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
            />
          </div>

          <div className="input-group">
            <label>New Password</label>

            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
            />
          </div>

          <button type="submit">
            Change Password
          </button>

        </form>

      </div>
    </div>
  );
}

export default ChangePassword;