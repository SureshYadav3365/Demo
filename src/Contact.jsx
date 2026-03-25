import React from "react";
import "./Contact.css"; // 👈 sirf ye hi use hoga

const Login = () => {
  return (
    <div className="contact">

      {/* Hero Section */}
      <div className="contact-hero">
        <h1>Login</h1>
        <p>Welcome back 👋</p>
      </div>

      {/* Main Section */}
      <div className="contact-container">

        {/* Left Info */}
        <div className="contact-info">
          <h2>User Login</h2>
          <p>Enter your details to access your account</p>
          <p>🔐 Secure & Fast Login</p>
        </div>

        {/* Login Form */}
        <form className="contact-form">
          <input type="email" placeholder="Enter your email" required />
          <input type="password" placeholder="Enter your password" required />
          <button type="submit">Login ➜</button>
        </form>

      </div>

    </div>
  );
};

export default Login;