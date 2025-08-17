// pages/AuthPage.jsx
import { useState } from "react";
import { login, registerUser } from "../services/api";

export default function AuthPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ username: "", email: "", password: "", role: "" });
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    try {
      if (isLogin) {
        await login(form.email, form.password);
        onLogin();
      } else {
        await registerUser(form);
        setMessage("Registered successfully. You can log in now.");
        setIsLogin(true);
      }
    } catch {
      setMessage(isLogin ? "Login failed" : "Registration failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h3 className="text-center mb-3">{isLogin ? "Login" : "Register"}</h3>

      {!isLogin && (
        <>
          <input
            className="form-control mb-2"
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          <input
            className="form-control mb-2"
            placeholder="Role"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          />
        </>
      )}

      <input
        className="form-control mb-2"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        className="form-control mb-2"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button className="btn btn-primary w-100" onClick={handleSubmit}>
        {isLogin ? "Login" : "Register"}
      </button>

      {message && <p className="text-center mt-3 text-danger">{message}</p>}

      <p className="text-center mt-3">
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <button
          className="btn btn-link p-0"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "Register" : "Login"}
        </button>
      </p>
    </div>
  );
}
