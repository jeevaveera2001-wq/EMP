import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove authentication data
    localStorage.removeItem("token");

    // Redirect to login page
    navigate("/login");
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        background: "#282c34",
        color: "#fff",
      }}
    >
      <h2>Employee Management </h2>

      <button
        onClick={handleLogout}
        style={{
          padding: "8px 16px",
          cursor: "pointer",
          border: "none",
          borderRadius: "5px",
          background: "#dc3545",
          color: "#fff",
        }}
      >
        Logout
      </button>
    </header>
  );
};

export default Header;