import "../styles.css";
import React, { useState } from "react";

export default function ClientDashboard() {
  const today =
    new Date().toISOString().split("T")[0];
  const [formData, setFormData] = useState({
    employeeName: "",
    employeeAddress: "",
    birthdate: today, school: "",
    course: "",
    jobExperience: "",
    mother: "",
    father: "",
    wife: "",
    children: ""
  });
  const handleChange = (e) => {
    setFormData
      ({ ...formData, [e.target.name]: e.target.value });
  }; const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Form submitted successfully!");
  };
  return (
    <div className="dashboard" style={{ paddingTop: "80px" }}>
      <nav className="navbar">
        <div className="logo">ORANGE CITIZEN</div>
        <ul>
          <li><a href="#">Dashboard</a></li>
          <li><a href="#">Profile</a></li>
          <li><a href="#">Settings</a></li>
        </ul>
        <form className="container-fluid justify-content-start">
          <button className="signout-btn">Sign Out</button>
        </form>
      </nav>

      <h1>User Entry Form</h1>
      <form className="form-container" onSubmit={handleSubmit}>
        <label>
          Employee Name:
          <input type="text" name="employeeName" value={formData.employeeName} onChange={handleChange} />
        </label>

        <label>
          Employee Address:
          <input type="text" name="employeeAddress" value={formData.employeeAddress} onChange={handleChange} />
        </label>

        <label>
          Birthdate:
          <input type="date" name="birthdate" value={formData.birthdate} onChange={handleChange} />
        </label>

        <label>
          School:
          <input type="text" name="school" value={formData.school} onChange={handleChange} />
        </label>

        <label>
          Course:
          <input type="text" name="course" value={formData.course} onChange={handleChange} />
        </label>

        <label>
          Job Experience:
          <textarea name="jobExperience" value={formData.jobExperience} onChange={handleChange} />
        </label>

        <h3>Relatives</h3>
        <label>
          Mother:
          <input type="text" name="mother" value={formData.mother} onChange={handleChange} />
        </label>

        <label>
          Father:
          <input type="text" name="father" value={formData.father} onChange={handleChange} />
        </label>

        <label>
          Wife:
          <input type="text" name="wife" value={formData.wife} onChange={handleChange} />
        </label>

        <label>
          Children:
          <input type="text" name="children" value={formData.children} onChange={handleChange} />
        </label>

        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  );
}
