import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../services/authService";
import "../styles.css";

export default function Register(){

  const navigate = useNavigate();

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const [role,setRole] = useState("CLIENT");

  const handleRegister = async (e) => {
    e.preventDefault();

    const res = await register({username,password,role});
    alert(res.data);

    if(res.data === "User registered successfully"){
      navigate("/");
    }
  };

  return(
    <div className="login-container">
      <form onSubmit={handleRegister} className="card">
        <h2>Register</h2>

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

        <select
          value={role}
          onChange={(e)=>setRole(e.target.value)}
        >
          <option value="CLIENT">CLIENT</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <button type="submit">Register</button>

        <p
          style={{marginTop:"15px",cursor:"pointer",color:"#ff6a00"}}
          onClick={()=>navigate("/")}
        >
          Back to Login
        </p>
      </form>
    </div>
  );
}