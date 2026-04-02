import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Eligibility() {
  const nav = useNavigate();

  const [income, setIncome] = useState("");
  const [age, setAge] = useState("");
  const [disease, setDisease] = useState("");
  const [locationType, setLocationType] = useState("");
  const [urgency, setUrgency] = useState("");
  const [result, setResult] = useState([]);

  const checkEligibility = () => {
    const matchedOptions = [];

    if (income === "low") {
      matchedOptions.push("Ayushman Bharat");
      matchedOptions.push("State Health Support Scheme");
    }

    if (disease === "heart") {
      matchedOptions.push("Cardiac Care NGO Support");
    }

    if (disease === "cancer") {
      matchedOptions.push("Cancer Relief Sponsor Program");
    }

    if (disease === "kidney") {
      matchedOptions.push("Kidney Care Assistance Program");
    }

    if (Number(age) > 0 && Number(age) < 18) {
      matchedOptions.push("Child Healthcare Support");
    }

    if (locationType === "rural") {
      matchedOptions.push("Rural Medical Access Support");
    }

    if (urgency === "high") {
      matchedOptions.push("Emergency Sponsor Fast-Track");
    }

    if (matchedOptions.length === 0) {
      matchedOptions.push("Basic Government Healthcare Scheme");
    }

    setResult(matchedOptions);
  };

  return (
    <div className="page">
      <h2 className="subtitle">Eligibility Checker</h2>

      <div className="white-card">
        <p className="text-muted" style={{ marginTop: 0 }}>
          Enter patient details to discover the most relevant healthcare
          schemes, NGO help, and sponsor support.
        </p>

        <label>Income Level</label>
        <select
          className="select-box"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
        >
          <option value="">Select income level</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <label>Age</label>
        <input
          className="input-box"
          type="number"
          placeholder="Enter patient age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <label>Disease Category</label>
        <select
          className="select-box"
          value={disease}
          onChange={(e) => setDisease(e.target.value)}
        >
          <option value="">Select disease category</option>
          <option value="heart">Heart Disease</option>
          <option value="cancer">Cancer</option>
          <option value="kidney">Kidney Disease</option>
        </select>

        <label>Area Type</label>
        <select
          className="select-box"
          value={locationType}
          onChange={(e) => setLocationType(e.target.value)}
        >
          <option value="">Select area type</option>
          <option value="urban">Urban</option>
          <option value="rural">Rural</option>
        </select>

        <label>Urgency Level</label>
        <select
          className="select-box"
          value={urgency}
          onChange={(e) => setUrgency(e.target.value)}
        >
          <option value="">Select urgency</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <Button onClick={checkEligibility}>Check Eligibility</Button>
      </div>

      {result.length > 0 && (
        <div className="status-box">
          <h3 style={{ marginTop: 0 }}>Recommended for You</h3>

          <p className="text-muted">
            Based on the entered patient profile, these support options may be suitable:
          </p>

          {result.map((item, index) => (
            <p key={index} style={{ margin: "8px 0" }}>
              ✔ {item}
            </p>
          ))}

          <Button onClick={() => nav("/smart-match")}>View Smart Match</Button>
        </div>
      )}
    </div>
  );
}