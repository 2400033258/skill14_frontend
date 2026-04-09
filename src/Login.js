import { useState } from "react";
import axios from "axios";

function Login() {
  const [user, setUser] = useState({ username: "", password: "" });

  const handleLogin = async () => {
    const res = await axios.post(
      "http://localhost:8080/api/users/login",
      user
    );

    if (res.data) {
      localStorage.setItem("userId", res.data.id);
      window.location = "/home";
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <input
        placeholder="Username"
        onChange={(e) => setUser({ ...user, username: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setUser({ ...user, password: e.target.value })}
      />

      <button onClick={handleLogin}>Login</button>

      <p
        onClick={() => (window.location = "/register")}
        style={{ cursor: "pointer", marginTop: "10px" }}
      >
        Don't have an account? Register
      </p>
    </div>
  );
}

export default Login;