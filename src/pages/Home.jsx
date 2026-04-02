import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Home() {
  const nav = useNavigate();

  return (
    <div className="page">
      {/* HEADER */}
      <div style={{ marginBottom: "18px" }}>
        <div className="text-muted">Welcome back 👋</div>
        <h2 className="subtitle" style={{ margin: 0 }}>
          Priya
        </h2>
      </div>

      {/* HERO SECTION */}
      <div className="banner">
        <h3 style={{ margin: 0, fontSize: "26px", lineHeight: 1.2 }}>
          Find the right healthcare support — faster & smarter
        </h3>

        <p style={{ marginTop: "10px", opacity: 0.9 }}>
          Discover schemes, sponsors, and hospitals with a guided healthcare journey.
        </p>

        <div style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
          <button
            className="secondary-btn"
            style={{ background: "white" }}
            onClick={() => nav("/eligibility")}
          >
            Check Eligibility
          </button>

          <button
            className="secondary-btn"
            style={{ color: "white", border: "1px solid white" }}
            onClick={() => nav("/smart-match")}
          >
            Smart Match
          </button>
        </div>
      </div>

      {/* BEST MATCH PREVIEW */}
      <div className="white-card highlight-card">
        <span className="recommend-badge">Best Match</span>

        <p style={{ fontWeight: "800", margin: "6px 0" }}>
          Ayushman Bharat + NGO Sponsor + Hospital
        </p>

        <p className="text-muted">
          Based on your profile, this combination can cover most of your treatment cost.
        </p>
      </div>

      {/* QUICK ACTIONS */}
      <h3 style={{ marginTop: "20px" }}>Quick Actions</h3>

      <div className="grid-two">
        <div className="quick-card" onClick={() => nav("/eligibility")}>
          🧾 <br />
          Eligibility
        </div>

        <div className="quick-card" onClick={() => nav("/smart-match")}>
          💡 <br />
          Smart Match
        </div>

        <div className="quick-card" onClick={() => nav("/apply")}>
          📝 <br />
          Apply
        </div>

        <div className="quick-card" onClick={() => nav("/tracking")}>
          📍 <br />
          Tracking
        </div>
      </div>

      {/* WHY DIFFERENT */}
      <h3>Why Arogyabandhu?</h3>

      <div className="white-card">
        💡 All healthcare support in one place
      </div>

      <div className="white-card">
        💰 Smart funding match (scheme + sponsor)
      </div>

      <div className="white-card">
        🧠 Guided journey from symptoms to treatment
      </div>

      <div className="white-card">
        🔗 Patients + Hospitals + Govt + Sponsors connected
      </div>

      {/* IMPACT */}
      <h3>Impact</h3>

      <div className="grid-two">
        <div className="quick-card">
          <b>1200+</b> <br />
          Patients
        </div>

        <div className="quick-card">
          <b>₹45L+</b> <br />
          Funding
        </div>
      </div>

      {/* HELP BUTTON */}
      <button
        style={{
          position: "fixed",
          right: "20px",
          bottom: "80px",
          background: "#16a34a",
          color: "white",
          border: "none",
          padding: "12px 16px",
          borderRadius: "30px",
          cursor: "pointer",
        }}
        onClick={() => nav("/help")}
      >
        💬 Help
      </button>

      <Navbar />
    </div>
  );
}