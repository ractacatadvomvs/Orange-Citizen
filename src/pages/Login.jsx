import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";
import "../styles.css";

export default function Login() {

  const navigate = useNavigate();

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await login({username,password});

      if(!res.data){
        alert("Invalid credentials");
        return;
      }

      if(res.data.role === "ADMIN"){
        navigate("/admin");
      } else {
        navigate("/client");
      }

    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleLogin} className="card">
        <h2>ERP System</h2>

        <input
          type="text"
          placeholder="Username"
          required
          onChange={(e)=>setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          required
          onChange={(e)=>setPassword(e.target.value)}
        />
        

        <button type="submit">Login</button>

        <p
          style={{
            marginTop:"15px",
            cursor:"pointer",
            color:"#ff6a00",
            textAlign:"center"
          }}
          onClick={()=>navigate("/register")}
        >
          Create Account
        </p>
      </form>
    </div>
  );
}