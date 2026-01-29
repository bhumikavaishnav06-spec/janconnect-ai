import { useState } from "react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (email === "citizen@janconnect.ai" && password === "123456") {
      onLogin("citizen");
    } 
    else if (email === "admin@janconnect.ai" && password === "admin123") {
      onLogin("admin");
    } 
    else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>JanConnect AI</h2>
        <p>Citizen / Admin Login</p>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleSubmit}>Login</button>

        <p className="login-hint">
          Citizen: citizen@janconnect.ai / 123456 <br />
          Admin: admin@janconnect.ai / admin123
        </p>

        <small>Demo login – no real authentication</small>
      </div>
    </div>
  );
}
