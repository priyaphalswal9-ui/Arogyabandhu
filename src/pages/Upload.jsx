import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Upload() {
  const nav = useNavigate();

  const handleUpload = () => {
    localStorage.setItem("documentsUploaded", "yes");
    alert("Documents uploaded successfully ✅");
  };

  return (
    <div className="page">
      <h2 className="subtitle">Upload Documents</h2>

      <div className="white-card">
        <p style={{ fontWeight: "800", marginTop: 0 }}>Required Documents</p>
        <p className="text-muted">
          Upload the key documents needed for scheme approval, sponsor review,
          and hospital verification.
        </p>

        <p style={{ margin: "8px 0" }}>✔ Aadhaar / ID Proof</p>
        <p style={{ margin: "8px 0" }}>✔ Income Certificate</p>
        <p style={{ margin: "8px 0" }}>✔ Diagnosis Report</p>
        <p style={{ margin: "8px 0" }}>✔ Hospital Estimate</p>

        <Button onClick={handleUpload}>Upload Documents</Button>
      </div>

      <div className="white-card">
        <h3 style={{ marginTop: 0 }}>Current Upload Status</h3>

        <p style={{ margin: "8px 0" }}>
          <strong>Aadhaar / ID Proof:</strong> Uploaded
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>Income Certificate:</strong> Pending
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>Diagnosis Report:</strong> Uploaded
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>Hospital Estimate:</strong> Pending
        </p>
      </div>

      <div className="white-card">
        <h3 style={{ marginTop: 0 }}>Why documents matter</h3>
        <p className="text-muted" style={{ marginBottom: 0 }}>
          These documents help verify patient identity, financial need,
          treatment requirement, and hospital recommendation so that funding
          approval can move faster.
        </p>
      </div>

      <Button onClick={() => nav("/tracking")}>Continue to Tracking</Button>
    </div>
  );
}