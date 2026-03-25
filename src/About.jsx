import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about">
      
      {/* Hero Section */}
      <div className="about-hero">
        <h1>About Us</h1>
        <p>We create modern and beautiful web experiences 🚀</p>
      </div>

      {/* Content Section */}
      <div className="about-content">
        
        <div className="card">
          <h2>🚀 Our Mission</h2>
          <p>
            Hamara goal hai ki hum simple aur powerful websites banayein jo
            users ke kaam ko easy bana de.
          </p>
        </div>

        <div className="card">
          <h2>💡 Our Vision</h2>
          <p>
            Future me hum ek aisa platform banana chahte hain jo fast,
            secure aur user-friendly ho.
          </p>
        </div>

        <div className="card">
          <h2>📞 Contact</h2>
          <p>Email: support@example.com</p>
        </div>

      </div>
    </div>
  );
};

export default About;