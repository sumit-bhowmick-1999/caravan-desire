import { useState } from "react";
import "./BookingForm.css";
import { FaPhoneAlt, FaUser, FaEnvelope, FaCalendarAlt, FaClock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function BookingForm({ isOpen, onClose, customItems, category }) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);
  const [existingUser, setExistingUser] = useState(false);

  const [form, setForm] = useState({
    phone: "",
    name: "",
    email: "",
    date: "",
    time: "",
    note: ""
  });

  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ STEP VALIDATIONS
 const validateStep1 = async () => {
  let err = {};

  if (!form.phone) err.phone = "Phone is required";
  else if (!/^[6-9]\d{9}$/.test(form.phone))
    err.phone = "Enter valid 10-digit phone";

  setErrors(err);
  if (Object.keys(err).length !== 0) return;

  try {
    const res = await fetch("https://comjoyinfo.co.in/event/backend/check-user.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ phone: form.phone })
    });

    const data = await res.json();

    if (data.status === "exists") {
      // ✅ Existing user
      setExistingUser(true);

      setForm((prev) => ({
        ...prev,
        name: data.name,
        email: data.email
      }));

      setStep(3); // 🚀 skip step 2
    } else {
      // 🆕 New user
      setExistingUser(false);
      setStep(2);
    }

  } catch (err) {
    console.error(err);
    setStep(2); // fallback
  }
};

  const validateStep2 = () => {
    let err = {};
    if (!form.name) err.name = "Name required";

    if (!form.email) err.email = "Email required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      err.email = "Invalid email";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const validateStep3 = () => {
    let err = {};

    if (!form.date) err.date = "Date required";
    if (!form.time) err.time = "Time required";

    if (form.date && form.time) {
      const selected = new Date(`${form.date}T${form.time}`);
      const now = new Date();
      const diff = (selected - now) / (1000 * 60 * 60);

      if (diff < 24) {
        err.date = "Booking must be at least 24 hrs later";
      }
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ✅ FINAL SUBMIT (FIXED + SAFE)
  const handleSubmit = async () => {
    if (!validateStep3() || isSubmitting) return;

    setIsSubmitting(true); // 🔒 prevent double click

    try {
      const res = await fetch("https://comjoyinfo.co.in/event/backend/create-booking.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
       body: JSON.stringify({
  ...form,
  customItems: customItems || [],
  category: category
})
      });

      const data = await res.json();

      if (data.status === "success") {
  setShowSuccess(true);
}
 else if (data.status === "duplicate") {
        alert("⚠️ You already booked this slot!");
      } else {
        alert("Error saving booking");
      }

    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setIsSubmitting(false); // 🔓 unlock
    }
  };

  return (
    <div className="booking-overlay">
      <div className="booking-sheet">

        <div className="sheet-header">
          <h4>🎉 Book Your Event</h4>
          <button onClick={onClose}>✖</button>
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <div className="form-step">
            <h3>Enter your phone</h3>

            <div className="input-group">
              <FaPhoneAlt />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
            {errors.phone && <span className="error">{errors.phone}</span>}

           <button onClick={validateStep1}>
              Continue →
            </button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="form-step">
            <h3>Your Details</h3>

            <div className="input-group">
              <FaUser />
             <input
  type="text"
  name="name"
  placeholder="Full Name"
  value={form.name}
  onChange={handleChange}
  readOnly={existingUser}
/>
            </div>
            {errors.name && <span className="error">{errors.name}</span>}

            <div className="input-group">
              <FaEnvelope />
              <input
  type="email"
  name="email"
  placeholder="Email Address"
  value={form.email}
  onChange={handleChange}
  readOnly={existingUser}
/>
            </div>
            {errors.email && <span className="error">{errors.email}</span>}

            <button onClick={() => validateStep2() && setStep(3)}>
              Continue →
            </button>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="form-step">
            <h3>Event Details</h3>
<small style={{color: "#E0D6B8" }} >Enter Event Date</small>
            <div className="input-group">
              <FaCalendarAlt />
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
              />
            </div>
            {errors.date && <span className="error">{errors.date}</span>}
<small style={{color: "#E0D6B8" }} >Enter Event Timing</small>
            <div className="input-group">
              <FaClock />
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
              />
            </div>
            {errors.time && <span className="error">{errors.time}</span>}

            <textarea
              name="note"
              placeholder="✨ Add special requests (theme, cake, surprise, etc.)"
              value={form.note}
              onChange={handleChange}
            />

            <button 
              className="submit-btn" 
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Confirm Booking ✨"}
            </button>
          </div>
        )}

      </div>

      {showSuccess && (
  <div className="success-overlay">
    <div className="success-modal">
      
      <div className="tick-circle">
        ✔
      </div>

      <h3>Booking Confirmed</h3>
      <small>Login to check the status by your booking phone number from the home page.</small>
<br/>
      <button
        onClick={() => {
          setShowSuccess(false);
          setForm({
            phone: "",
            name: "",
            email: "",
            date: "",
            time: "",
            note: ""
          });
          setStep(1);
          onClose();
          navigate("/");
        }}
      >
        OK
      </button>
    </div>
  </div>
)}
    </div>
  );
}

export default BookingForm;