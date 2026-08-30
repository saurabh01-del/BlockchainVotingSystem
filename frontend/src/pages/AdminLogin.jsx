import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Login.css";

function AdminLogin() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loginAdmin = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/admin/login",
        {
          username,
          password
        }
      );

      if (res.data.success) {

        localStorage.setItem(
          "adminToken",
          res.data.token
        );

        alert("Login Successful");

        navigate("/admin/dashboard");

      }

    } catch (err) {

      alert(
        err.response?.data?.message ||
        "Login Failed"
      );

    }

  };

  return (

    <div className="login-container">
<div className="login-card">

        <h1>Admin Login</h1>

        <form onSubmit={loginAdmin}>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <button type="submit">

            Login

          </button>

        </form>

      </div>

    </div>

  );

}

export default AdminLogin;