import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function SchemeDetails() {
  const nav = useNavigate();

  return (
    <div className="page">
      <h2 className="subtitle">Ayushman Bharat PM-JAY</h2>

      <div className="white-card">
        <span className="recommend-badge">Government Healthcare Support</span>
        <p className="text-muted" style={{ marginTop: "10px" }}>
          Ayushman Bharat PM-JAY provides health coverage support for eligible
          families and helps reduce treatment burden through empanelled
          hospitals and cashless care.
        </p>
      </div>

      <div className="white-card">
        <h3 style={{ marginTop: 0 }}>Key Benefits</h3>

        <p style={{ margin: "8px 0" }}>✔ Up to ₹5 lakh family coverage</p>
        <p style={{ margin: "8px 0" }}>✔ Cashless treatment support</p>
        <p style={{ margin: "8px 0" }}>✔ Empanelled hospital network</p>
        <p style={{ margin: "8px 0" }}>✔ Major surgeries and hospitalization covered</p>
        <p style={{ margin: "8px 0" }}>✔ Paperless and simplified process</p>
      </div>

      <div className="white-card">
        <h3 style={{ marginTop: 0 }}>Who Can Apply?</h3>

        <p className="text-muted">
          Low-income families and eligible households listed under the required
          government databases. Patients needing hospitalization or major
          treatment support may benefit from this program.
        </p>
      </div>

      <div className="white-card">
        <h3 style={{ marginTop: 0 }}>Documents Required</h3>

        <p style={{ margin: "8px 0" }}>✔ Aadhaar / ID Proof</p>
        <p style={{ margin: "8px 0" }}>✔ Income Certificate</p>
        <p style={{ margin: "8px 0" }}>✔ Diagnosis Report</p>
        <p style={{ margin: "8px 0" }}>✔ Hospital Estimate</p>
      </div>

      <div className="white-card">
        <h3 style={{ marginTop: 0 }}>Coverage Snapshot</h3>

        <p style={{ margin: "8px 0" }}>
          <strong>Type:</strong> Government Scheme
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>Main Benefit:</strong> Cashless treatment support
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>Best For:</strong> Critical care and major hospitalization
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>Status:</strong> Highly Recommended
        </p>
      </div>

      <Button onClick={() => nav("/eligibility")}>Check Eligibility</Button>

      <Button
        type="secondary"
        onClick={() => window.open("https://pmjay.gov.in/", "_blank")}
      >
        Visit Official Website
      </Button>
    </div>
  );
}