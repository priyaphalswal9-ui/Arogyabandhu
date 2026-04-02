import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Login() {
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please fill email and password");
      return;
    }

    nav("/home");
  };

  return (
    <div className="center-page">
      <div className="card-box">
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <div style={{ fontSize: "42px", marginBottom: "8px" }}>💚</div>

          <h1
            className="subtitle"
            style={{
              marginTop: 0,
              marginBottom: "8px",
              textAlign: "center",
            }}
          >
            Welcome to Arogyabandhu
          </h1>

          <p className="text-muted" style={{ lineHeight: 1.6 }}>
            One platform for healthcare schemes, sponsors, hospitals, funding,
            and treatment tracking.
          </p>
        </div>

        <label>Email</label>
        <input
          className="input-box"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          className="input-box"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button onClick={handleLogin}>Login</Button>

        <div style={{ textAlign: "center", marginTop: "14px" }}>
          <span className="text-muted">
            Built for simple and guided healthcare access
          </span>
        </div>
      </div>
    </div>
  );
}