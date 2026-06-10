import "./Footer.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import {
  MapPin,
  Phone,
  Mail,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  UserCircle2,
} from "lucide-react";

function Footer() {
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    // ✅ validation
    if (!/^[0-9]{10}$/.test(phone)) {
      alert("Enter valid 10 digit mobile number");
      return;
    }

    try {
      console.log("Sending phone:", phone);

      const res = await fetch("https://comjoyinfo.co.in/event/backend/login.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone }),
      });

      const data = await res.json();

      if (data.status) {
        localStorage.setItem("user", JSON.stringify(data));
        navigate("/dashboard"); // ✅ redirect
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Server error. Try again.");
    }
  };

  return (
    <footer className="footer">
      {/* TOP CTA */}
      <div className="cta-section">
        <div className="cta-badge">
          <Sparkles size={18} />
          <span>Premium Event Booking</span>
        </div>

        <h2>Let’s Make Your Event Unforgettable</h2>

        <p className="cta-text">
          Book birthdays, weddings, surprise parties, corporate events and more
          with elegant planning, trusted service, and smooth booking experience.
        </p>

        <div className="cta-features">
          <span>
            <ShieldCheck size={16} /> Trusted Service
          </span>
          <span>
            <Sparkles size={16} /> Custom Packages
          </span>
          <span>
            <UserCircle2 size={16} /> Fast Login
          </span>
        </div>

        {/* LOGIN BOX */}
        <div className="phone-login-box">
          <div className="input-box">
            <Phone size={18} />
            <input
              type="tel"
              placeholder="Enter 10 Digit Mobile Number"
              maxLength="10"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <button onClick={handleLogin}>
            Continue <ArrowRight size={18} />
          </button>
        </div>

        <p className="small-note">
          Already placed order? Track your order status here • Login with booking
          mobile number
        </p>
      </div>

      {/* MAIN FOOTER GRID */}
      <div className="footer-container">
        {/* BRAND */}
        <div className="footer-col brand">
          <h3>DESIRE BY CARAVAN</h3>
          <p>
            We specialize in crafting premium, personalized events that turn
            moments into unforgettable experiences. From intimate gatherings to
            grand celebrations — we handle everything with perfection.
          </p>

          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
            <FaYoutube />
          </div>
        </div>

        {/* TERMS */}
        <div className="footer-col">
          <h4>Terms & Conditions</h4>
          <ul>
            <li>Booking Policy</li>
            <li>Service Guideline</li>
            <li>Cancellation Policy</li>
          </ul>
        </div>

        {/* LINKS */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>About Us</li>
            <li>Reach Us</li>
            <li>Gallery</li>
            <li>FAQs</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <p>
            <MapPin size={14} /> Kolkata, India
          </p>
          <p>
            <Phone size={14} /> +91 9876543210
          </p>
          <p>
            <Mail size={14} /> desire@caravaneventmanagement.com
          </p>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© 2026 DESIRE BY CARAVAN. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;