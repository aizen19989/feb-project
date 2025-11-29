"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    setMessage(data.message);

    if (data.token) {
      localStorage.setItem("token", data.token);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ fontSize: 30, fontWeight: "bold" }}>Login</h1>

      <form onSubmit={handleLogin} style={{ width: 300, marginTop: 20 }}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: 10,
            background: "black",
            color: "white",
            fontWeight: "bold",
          }}
        >
          Login
        </button>
      </form>

      <p style={{ marginTop: 20 }}>{message}</p>
    </div>
  );
}
