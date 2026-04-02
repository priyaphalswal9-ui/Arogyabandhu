import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Help() {
  const nav = useNavigate();

  return (
    <div className="page">
      <h2 className="subtitle">Help & Guidance</h2>

      <div className="white-card highlight-card">
        <span className="recommend-badge">Need Support?</span>
        <p style={{ margin: "10px 0 6px 0", fontWeight: "800" }}>
          We guide you at every step
        </p>
        <p className="text-muted" style={{ marginBottom: 0 }}>
          Arogyabandhu helps patients understand what to do next — from
          eligibility and documents to hospital support and tracking.
        </p>
      </div>

      <div className="white-card">
        <h3 style={{ marginTop: 0 }}>How to use Arogyabandhu</h3>

        <p style={{ margin: "8px 0" }}>1. Check your eligibility</p>
        <p style={{ margin: "8px 0" }}>2. View your smart funding match</p>
        <p style={{ margin: "8px 0" }}>3. Fill the support application</p>
        <p style={{ margin: "8px 0" }}>4. Upload required documents</p>
        <p style={{ margin: "8px 0" }}>5. Track funding and treatment status</p>
      </div>

      <div className="white-card">
        <h3 style={{ marginTop: 0 }}>Documents you may need</h3>

        <p style={{ margin: "8px 0" }}>✔ Aadhaar / ID Proof</p>
        <p style={{ margin: "8px 0" }}>✔ Income Certificate</p>
        <p style={{ margin: "8px 0" }}>✔ Diagnosis Report</p>
        <p style={{ margin: "8px 0" }}>✔ Hospital Estimate</p>
      </div>

      <div className="white-card">
        <h3 style={{ marginTop: 0 }}>Common Questions</h3>

        <p style={{ margin: "10px 0 6px 0", fontWeight: "700" }}>
          Who can use this platform?
        </p>
        <p className="text-muted" style={{ marginTop: 0 }}>
          Any patient looking for treatment support, scheme information,
          sponsor help, or hospital guidance.
        </p>

        <p style={{ margin: "10px 0 6px 0", fontWeight: "700" }}>
          What if one scheme is not enough?
        </p>
        <p className="text-muted" style={{ marginTop: 0 }}>
          The smart match combines scheme support, NGO help, and sponsor
          assistance to reduce the funding gap.
        </p>

        <p style={{ margin: "10px 0 6px 0", fontWeight: "700" }}>
          Can I track my progress?
        </p>
        <p className="text-muted" style={{ marginTop: 0 }}>
          Yes, you can track application progress, document stage, and
          treatment journey in the tracking section.
        </p>
      </div>

      <div className="white-card">
        <h3 style={{ marginTop: 0 }}>Emergency Guidance</h3>
        <p className="text-muted" style={{ marginBottom: "10px" }}>
          For urgent medical situations, contact the nearest hospital first.
          Use Arogyabandhu to reduce treatment delay and arrange support faster.
        </p>

        <p style={{ margin: "8px 0" }}>
          <strong>Support Helpline:</strong> +91 98765 43210
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>Email:</strong> help@arogyabandhu.in
        </p>
      </div>

      <Button onClick={() => nav("/home")}>Back to Home</Button>
    </div>
  );
}