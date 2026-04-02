import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Apply() {
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [aadhaar, setAadhaar] = useState("");
  const [phone, setPhone] = useState("");
  const [hospital, setHospital] = useState("");
  const [treatment, setTreatment] = useState("");
  const [amountNeeded, setAmountNeeded] = useState("");

  const handleSubmit = () => {
    if (!name || !aadhaar || !phone || !hospital || !treatment || !amountNeeded) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem("applicationStatus", "submitted");
    localStorage.setItem("patientName", name);
    localStorage.setItem("selectedHospital", hospital);
    localStorage.setItem("treatmentType", treatment);

    alert("Application submitted successfully ✅");
    nav("/upload");
  };

  return (
    <div className="page">
      <h2 className="subtitle">Apply for Support</h2>

      <div className="white-card">
        <p className="text-muted" style={{ marginTop: 0 }}>
          Complete this application to start funding, hospital, and treatment support.
        </p>

        <label>Full Name</label>
        <input
          className="input-box"
          type="text"
          placeholder="Enter full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Aadhaar Number</label>
        <input
          className="input-box"
          type="text"
          placeholder="Enter Aadhaar number"
          value={aadhaar}
          onChange={(e) => setAadhaar(e.target.value)}
        />

        <label>Phone Number</label>
        <input
          className="input-box"
          type="text"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <label>Preferred Hospital</label>
        <input
          className="input-box"
          type="text"
          placeholder="Enter hospital name"
          value={hospital}
          onChange={(e) => setHospital(e.target.value)}
        />

        <label>Treatment Need</label>
        <input
          className="input-box"
          type="text"
          placeholder="Enter treatment type"
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
        />

        <label>Estimated Amount Needed</label>
        <input
          className="input-box"
          type="text"
          placeholder="Enter estimated amount"
          value={amountNeeded}
          onChange={(e) => setAmountNeeded(e.target.value)}
        />

        <div className="cost-box">
          <p style={{ margin: "0 0 10px 0", fontWeight: "800" }}>
            Suggested Funding Breakdown
          </p>
          <p style={{ margin: "6px 0" }}>Estimated Treatment Cost: ₹2,00,000</p>
          <p style={{ margin: "6px 0" }}>Govt Scheme Support: ₹1,50,000</p>
          <p style={{ margin: "6px 0" }}>NGO Support: ₹30,000</p>
          <p style={{ margin: "6px 0" }}>CSR Sponsor Support: ₹20,000</p>
          <p style={{ margin: "6px 0", fontWeight: "800" }}>
            Remaining Amount: ₹0
          </p>
        </div>

        <Button onClick={handleSubmit}>Submit Application</Button>
      </div>
    </div>
  );
}