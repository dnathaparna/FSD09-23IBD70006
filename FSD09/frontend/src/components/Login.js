import React, { useState } from "react";
import API from "../services/api";

function Login() {
  const [user, setUser] = useState({ username: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", user);
      localStorage.setItem("token", res.data);
      setMsg("Login Successful");
    } catch (err) {
      setMsg("Invalid Credentials");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Username"
        onChange={(e) => setUser({ ...user, username: e.target.value })}
      />
      <input type="password" placeholder="Password"
        onChange={(e) => setUser({ ...user, password: e.target.value })}
      />
      <button type="submit">Login</button>
      <p>{msg}</p>
    </form>
  );
}

export default Login;