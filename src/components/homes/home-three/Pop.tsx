import React, { useState, useEffect } from "react";
import "./pop.css";
import boatImage from "/assets/img/hero/ship.png";
import logo from "/assets/img/logo/en-2.png";


interface PopupProps {
  show: boolean;
  onClose: () => void;
}

const Popup: React.FC<PopupProps> = ({ show, onClose }) => {
  const [msg, setMsg] = useState("");

  const [phonePlaceholder, setPhonePlaceholder] = useState("Enter 10 digit number");
  const [phonePattern, setPhonePattern] = useState("^[0-9]{7,15}$");

  useEffect(() => {
    fetch("https://getnos.io/neon/main.php")
      .then((res) => res.json())
      .then((data) => setMsg(data.message))
      .catch(() => {});
  }, []);

  if (!show) return null;

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === "+91") {
      setPhonePlaceholder("Enter 10-digit number");
      setPhonePattern("^[0-9]{10}$");
    } else {
      setPhonePlaceholder("Enter 7–15 digits");
      setPhonePattern("^[0-9]{7,15}$");
    }
  };

  return (
    <div className="popup-overlay">
      

      {/* Waves Background (BEHIND popup) */}
      <div className="waves-layer">
        <svg className="wave wave1" viewBox="0 0 1200 200">
          <path d="M0,60 C150,120 350,0 600,60 C850,120 1050,20 1200,60 L1200,200 L0,200 Z" />
        </svg>

        <svg className="wave wave2" viewBox="0 0 1200 200">
          <path d="M0,80 C150,20 350,140 600,80 C850,20 1050,140 1200,80 L1200,200 L0,200 Z" />
        </svg>

        <img src={boatImage} className="boat" alt="boat" />
      </div>

      {/* POPUP BOX */}
      <div className="popup-box">
      <img
  src={logo}
  alt="Logo"
  style={{
    width: "80px",
    height: "80px",
    display: "block",
    margin: "0 auto"
  }}
/>





      <h6 style={{ textAlign: "center", marginTop:"10px" }}>Share your details and our team will contact you shortly with the best package for you.</h6>


        <span className="popup-close" onClick={onClose}>×</span>

        {msg && <p className="api-msg">{msg}</p>}

        <form method="post" action="https://getnos.io/neon/main.php">
          <input type="text" name="firstname" required placeholder="Your First Name" />
          <input type="text" name="lastname" required placeholder="Your Last Name" />
          <input type="email" name="email" required placeholder="Your Email" />

          <div className="phone-row">
            <select name="countrycode" onChange={handleCountryChange}>
              <option value="+91">🇮🇳 +91</option>
              <option value="+1">🇺🇸 +1</option>
            </select>

            <input
              type="tel"
              name="phone"
              placeholder={phonePlaceholder}
              pattern={phonePattern}
              required
            />
          </div>
            <select name="affiliation" required className="form-field">
            <option value="">I am interested</option>
            <option value="Coral Lunch Package (Most Popular)">Coral Lunch Package (Most Popular)</option>
            <option value="Sunset Splash Package">Sunset Splash Package</option>
            <option value="Golden Sunset Adventure Package">Golden Sunset Adventure Package</option>
            <option value="Ultimate Sunset Scuba Experience (Top Pick)">Ultimate Sunset Scuba Experience (Top Pick)</option>
            <option value="Honeymoon Private Table Package">Honeymoon Private Table Package</option>
          </select>
          

          <button type="submit" className="cta-button">SUBMIT</button>
        </form>
      </div>
    </div>
  );
};

export default Popup;
