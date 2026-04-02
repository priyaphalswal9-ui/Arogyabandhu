import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function SmartMatch() {
  const nav = useNavigate();

  return (
    <div className="page">
      <h2 className="subtitle">Smart Funding Match</h2>

      <div className="white-card highlight-card">
        <span className="recommend-badge">Top Recommendation • 95% Match</span>

        <div style={{ fontSize: "24px", marginBottom: "8px" }}>💚</div>

        <h3 style={{ margin: "0 0 8px 0" }}>Ayushman Bharat PM-JAY</h3>

        <p className="text-muted" style={{ marginBottom: "10px" }}>
          Best suited for your patient profile based on income category,
          treatment requirement, and available hospital network.
        </p>

        <p style={{ margin: "6px 0" }}>
          <strong>Support Type:</strong> Government Scheme
        </p>
        <p style={{ margin: "6px 0" }}>
          <strong>Estimated Coverage:</strong> ₹1,50,000
        </p>
        <p style={{ margin: "6px 0" }}>
          <strong>Best For:</strong> Major hospitalization and critical care
        </p>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "14px",
            flexWrap: "wrap",
          }}
        >
          <button
            className="primary-btn"
            style={{ width: "auto", marginTop: 0 }}
            onClick={() => nav("/scheme-details")}
          >
            View Details
          </button>

          <button
            className="secondary-btn"
            style={{ width: "auto", marginTop: 0 }}
            onClick={() => window.open("https://pmjay.gov.in/", "_blank")}
          >
            Official Site
          </button>
        </div>
      </div>

      <div className="white-card">
        <span className="recommend-badge">NGO Support • 88% Match</span>

        <div style={{ fontSize: "24px", marginBottom: "8px" }}>🤝</div>

        <h3 style={{ margin: "0 0 8px 0" }}>Cardiac Care NGO Support</h3>

        <p className="text-muted" style={{ marginBottom: "10px" }}>
          NGO-based support for uncovered treatment expenses, medicines,
          emergency travel, and short-term medical needs.
        </p>

        <p style={{ margin: "6px 0" }}>
          <strong>Estimated Support:</strong> ₹30,000
        </p>
        <p style={{ margin: "6px 0" }}>
          <strong>Use Case:</strong> Gap funding after govt scheme
        </p>
        <p style={{ margin: "6px 0" }}>
          <strong>Priority:</strong> High
        </p>
      </div>

      <div className="white-card">
        <span className="recommend-badge">CSR Sponsor • 82% Match</span>

        <div style={{ fontSize: "24px", marginBottom: "8px" }}>🏢</div>

        <h3 style={{ margin: "0 0 8px 0" }}>Corporate Medical Relief Fund</h3>

        <p className="text-muted" style={{ marginBottom: "10px" }}>
          CSR-based medical emergency fund that can support partial treatment
          costs when primary scheme coverage is not enough.
        </p>

        <p style={{ margin: "6px 0" }}>
          <strong>Estimated Support:</strong> ₹20,000
        </p>
        <p style={{ margin: "6px 0" }}>
          <strong>Type:</strong> Corporate / CSR Assistance
        </p>
        <p style={{ margin: "6px 0" }}>
          <strong>Best For:</strong> Remaining uncovered treatment amount
        </p>
      </div>

      <div className="white-card">
        <span className="recommend-badge">Govt Hospital • 91% Match</span>

        <div style={{ fontSize: "24px", marginBottom: "8px" }}>🏥</div>

        <h3 style={{ margin: "0 0 8px 0" }}>Govt. General Hospital</h3>

        <p className="text-muted" style={{ marginBottom: "10px" }}>
          Nearby empanelled government hospital supporting treatment under the
          matched healthcare scheme.
        </p>

        <p style={{ margin: "6px 0" }}>
          <strong>Distance:</strong> 4.2 km
        </p>
        <p style={{ margin: "6px 0" }}>
          <strong>Cashless Treatment:</strong> Available
        </p>
        <p style={{ margin: "6px 0" }}>
          <strong>Recommended For:</strong> Heart and critical care support
        </p>
      </div>

      <div className="white-card">
        <span className="recommend-badge">Private Hospital • 79% Match</span>

        <div style={{ fontSize: "24px", marginBottom: "8px" }}>🏨</div>

        <h3 style={{ margin: "0 0 8px 0" }}>Apollo Partner Care</h3>

        <p className="text-muted" style={{ marginBottom: "10px" }}>
          Private hospital option with partner support, faster consultation,
          and discounted package availability for supported patients.
        </p>

        <p style={{ margin: "6px 0" }}>
          <strong>Distance:</strong> 7.1 km
        </p>
        <p style={{ margin: "6px 0" }}>
          <strong>Discount Support:</strong> Available on selected packages
        </p>
        <p style={{ margin: "6px 0" }}>
          <strong>Best For:</strong> Faster treatment access
        </p>
      </div>

      <div className="cost-box">
        <p style={{ margin: "0 0 10px 0", fontWeight: "800" }}>
          Estimated Treatment Funding Breakdown
        </p>

        <p style={{ margin: "6px 0" }}>Total Treatment Cost: ₹2,00,000</p>
        <p style={{ margin: "6px 0" }}>Govt Scheme Support: ₹1,50,000</p>
        <p style={{ margin: "6px 0" }}>NGO Support: ₹30,000</p>
        <p style={{ margin: "6px 0" }}>CSR Sponsor Support: ₹20,000</p>
        <p style={{ margin: "6px 0", fontWeight: "800" }}>
          Remaining Amount: ₹0
        </p>
      </div>

      <div className="white-card">
        <h3 style={{ marginTop: 0 }}>Why this match?</h3>

        <p className="text-muted" style={{ marginBottom: "8px" }}>
          The support combination was recommended using the patient profile and
          treatment requirements.
        </p>

        <p style={{ margin: "6px 0" }}>✔ Based on income category</p>
        <p style={{ margin: "6px 0" }}>✔ Based on disease / treatment need</p>
        <p style={{ margin: "6px 0" }}>✔ Based on funding gap after main scheme</p>
        <p style={{ margin: "6px 0" }}>✔ Based on nearby hospital access</p>
        <p style={{ margin: "6px 0" }}>✔ Based on urgency and affordability</p>
      </div>

      <button className="primary-btn full-width" onClick={() => nav("/apply")}>
        Continue to Apply
      </button>

      <Navbar />
    </div>
  );
}