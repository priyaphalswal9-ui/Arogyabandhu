import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const nav = useNavigate();
  const location = useLocation();

  return (
    <div className="navbar">
      <button
        className={`nav-btn ${location.pathname === "/home" ? "active" : ""}`}
        onClick={() => nav("/home")}
      >
        <span className="nav-icon">🏠</span>
        <span>Home</span>
      </button>

      <button
        className={`nav-btn ${
          location.pathname === "/smart-match" ? "active" : ""
        }`}
        onClick={() => nav("/smart-match")}
      >
        <span className="nav-icon">💡</span>
        <span>Match</span>
      </button>

      <button
        className={`nav-btn ${
          location.pathname === "/tracking" ? "active" : ""
        }`}
        onClick={() => nav("/tracking")}
      >
        <span className="nav-icon">📍</span>
        <span>Track</span>
      </button>
    </div>
  );
}