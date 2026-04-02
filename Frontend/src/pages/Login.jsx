import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [role, setRole] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (role === "admin") {
      navigate("/admin");
    } 
    else if (role === "agent") {
      navigate("/agent");
    } 
    else if (role === "user") {
      navigate("/user");
    } 
    else if (role === "proprietor") {
      navigate("/proprietor");
    } 
    else {
      alert("Please select login type");
    }
  };

  return (
    <div className="container">

      <h2>Login</h2>

      <form onSubmit={handleLogin}>

        <select onChange={(e) => setRole(e.target.value)} required>

          <option value="">Select Login Type</option>

          <option value="admin">Admin</option>
          <option value="agent">Agent</option>
          <option value="user">User</option>
          <option value="proprietor">Proprietor</option>

        </select>

        <input type="email" placeholder="Enter Email" required />

        <input type="password" placeholder="Enter Password" required />

        <button type="submit">Login</button>

      </form>

      <p>
        Don't have account? <Link to="/signup">Signup</Link>
      </p>

    </div>
  );
}

export default Login;