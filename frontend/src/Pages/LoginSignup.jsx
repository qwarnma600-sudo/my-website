import React, { useState } from "react";
import "./CSS/LoginSignup.css";
import axios from "axios";

const LoginSignup = () => {
  const [state, setState] = useState("Login");
  const [formData, setFormData] = useState({ username: "", password: "", email: "" });

  const changeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const login = async () => {
    try {
      const response = await axios.post("http://localhost:5000/login", {
        email: formData.email, password: formData.password,
      });
      if (response.data.success) {
        localStorage.setItem('userId', response.data.userId); // آئی ڈی سیو کریں
        alert("Login Successful!");
        window.location.replace("/");
      } else {
        alert(response.data.errors);
      }
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  const signup = async () => {
    try {
      const response = await axios.post("http://localhost:5000/signup", {
        username: formData.username, email: formData.email, password: formData.password,
      });
      if (response.data.success) {
        alert("Registered! Please login.");
        setState("Login");
      }
    } catch (error) {
      alert("Signup Error");
    }
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>{state}</h1>
        <div className="loginsignup-fields">
          {state === "Sign Up" ? <input name="username" onChange={changeHandler} type="text" placeholder="Name" /> : null}
          <input name="email" onChange={changeHandler} type="email" placeholder="Email" />
          <input name="password" onChange={changeHandler} type="password" placeholder="Password" />
        </div>
        <button onClick={() => state === "Login" ? login() : signup()}>Continue</button>
        <p onClick={() => setState(state === "Login" ? "Sign Up" : "Login")} style={{cursor: 'pointer'}}>
          {state === "Login" ? "Create an account?" : "Login here"}
        </p>
      </div>
    </div>
  );
};

export default LoginSignup;