import Navbar from "../components/Navbar";

export default function Tracking() {
  const applicationStatus = localStorage.getItem("applicationStatus");
  const documentsUploaded = localStorage.getItem("documentsUploaded");
  const patientName = localStorage.getItem("patientName") || "Priya";
  const selectedHospital =
    localStorage.getItem("selectedHospital") || "Govt. General Hospital";
  const treatmentType =
    localStorage.getItem("treatmentType") || "Heart Treatment";

  return (
    <div className="page">
      <h2 className="subtitle">Application & Treatment Tracking</h2>

      <div className="white-card highlight-card">
        <span className="recommend-badge">Live Journey Status</span>
        <p style={{ margin: "8px 0" }}>
          <strong>Patient:</strong> {patientName}
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>Hospital:</strong> {selectedHospital}
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>Treatment:</strong> {treatmentType}
        </p>
      </div>

      <div className="white-card">
        <h3 style={{ marginTop: 0 }}>Funding Progress</h3>

        <div className="step-row">
          <div className="step-dot"></div>
          <div>
            <strong>Application Submitted</strong>
            <div className="text-muted">
              {applicationStatus === "submitted"
                ? "Your support application has been submitted successfully."
                : "Waiting for application submission."}
            </div>
          </div>
        </div>

        <div className="step-row">
          <div className={`step-dot ${documentsUploaded === "yes" ? "" : "pending"}`}></div>
          <div>
            <strong>Documents Uploaded</strong>
            <div className="text-muted">
              {documentsUploaded === "yes"
                ? "Your documents have been uploaded for review."
                : "Upload required documents to continue verification."}
            </div>
          </div>
        </div>

        <div className="step-row">
          <div className="step-dot pending"></div>
          <div>
            <strong>Hospital Validation</strong>
            <div className="text-muted">
              The hospital will validate diagnosis, estimate, and treatment need.
            </div>
          </div>
        </div>

        <div className="step-row">
          <div className="step-dot pending"></div>
          <div>
            <strong>Scheme + Sponsor Review</strong>
            <div className="text-muted">
              Government scheme and sponsor support are under evaluation.
            </div>
          </div>
        </div>

        <div className="step-row">
          <div className="step-dot pending"></div>
          <div>
            <strong>Funds Release Pending</strong>
            <div className="text-muted">
              Approved support amount will be released after final review.
            </div>
          </div>
        </div>
      </div>

      <div className="white-card">
        <h3 style={{ marginTop: 0 }}>Treatment Journey</h3>

        <div className="step-row">
          <div className="step-dot"></div>
          <div>
            <strong>Symptoms Added</strong>
            <div className="text-muted">
              Patient need was identified and added to the system.
            </div>
          </div>
        </div>

        <div className="step-row">
          <div className="step-dot"></div>
          <div>
            <strong>Diagnosis Prepared</strong>
            <div className="text-muted">
              Medical condition details and reports have been recorded.
            </div>
          </div>
        </div>

        <div className="step-row">
          <div className="step-dot"></div>
          <div>
            <strong>Hospital Selected</strong>
            <div className="text-muted">
              Recommended care center has been selected for treatment support.
            </div>
          </div>
        </div>

        <div className="step-row">
          <div className="step-dot pending"></div>
          <div>
            <strong>Treatment Start Pending</strong>
            <div className="text-muted">
              Treatment begins after funding and verification completion.
            </div>
          </div>
        </div>

        <div className="step-row">
          <div className="step-dot pending"></div>
          <div>
            <strong>Recovery / Completion Pending</strong>
            <div className="text-muted">
              Final treatment outcome and patient recovery updates will appear here.
            </div>
          </div>
        </div>
      </div>

      <div className="cost-box">
        <p style={{ margin: "0 0 10px 0", fontWeight: "800" }}>
          Current Support Summary
        </p>
        <p style={{ margin: "6px 0" }}>Estimated Treatment Cost: ₹2,00,000</p>
        <p style={{ margin: "6px 0" }}>Govt Scheme Coverage: ₹1,50,000</p>
        <p style={{ margin: "6px 0" }}>NGO Support: ₹30,000</p>
        <p style={{ margin: "6px 0" }}>CSR Support: ₹20,000</p>
        <p style={{ margin: "6px 0", fontWeight: "800" }}>
          Remaining Amount: ₹0
        </p>
      </div>

      <Navbar />
    </div>
  );
}