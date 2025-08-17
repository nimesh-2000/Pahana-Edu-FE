import { useState } from "react";
import { registerUser } from "../services/api";

export default function Register() {
  const [form, setForm] = useState({ username: "", password: "", role: "", email: "" });

  const handleSubmit = async () => {
    try {
      await registerUser(form);
      alert("Registered Successfully");
    } catch {
      alert("Registration Failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h3 className="text-center">Register</h3>
      <input className="form-control mb-2" placeholder="Username"
        onChange={(e) => setForm({ ...form, username: e.target.value })} />
      <input className="form-control mb-2" placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input className="form-control mb-2" placeholder="Role"
        onChange={(e) => setForm({ ...form, role: e.target.value })} />
      <input type="password" className="form-control mb-2" placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button className="btn btn-success w-100" onClick={handleSubmit}>Register</button>
    </div>
  );
}
