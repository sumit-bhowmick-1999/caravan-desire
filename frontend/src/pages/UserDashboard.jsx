import React, { useEffect, useState } from "react";
import "./UserDashboard.css";

import {
  FiUser,
  FiPhone,
  FiMail,
  FiLogOut,
  FiCalendar,
  FiClock,
  FiPackage,
  FiCheckCircle,
  FiAlertCircle,
  FiShoppingBag,
  FiStar,
  FiTruck,
  FiCreditCard,
  FiHelpCircle,
  FiChevronRight,
} from "react-icons/fi";

export default function UserDashboard() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("orders");

  useEffect(() => {
    // Get user data from localStorage (set during login)
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        console.log("User data from storage:", userData);
        setUser(userData);
      } catch (e) {
        console.error("Error parsing user data:", e);
      }
    }
  }, []);

  if (!user) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "N/A";
    // Handle datetime string or time string
    if (time.includes("T")) {
      return new Date(time).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    if (time.includes(":")) {
      const [hours, minutes] = time.split(":");
      return new Date(2000, 0, 1, hours, minutes).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    return time;
  };

  const formatBookingDate = (datetime) => {
    if (!datetime) return "N/A";
    return new Date(datetime).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

 const getStatusConfig = (status) => {
  const baseStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "500",
    width: "fit-content",
  };

  if (!status) {
    return {
      style: {
        ...baseStyle,
        backgroundColor: "#fff3cd",
        color: "#856404",
      },
      icon: <FiAlertCircle size={12} />,
      label: "Pending",
    };
  }

  const s = String(status).toLowerCase();

  switch (s) {
    case "completed":
    case "co":
      return {
        style: {
          ...baseStyle,
          backgroundColor: "#d4edda",
          color: "#155724",
        },
        icon: <FiCheckCircle size={12} />,
        label: "Completed",
      };

    case "confirmed":
    case "con":
      return {
        style: {
          ...baseStyle,
          backgroundColor: "#cce5ff",
          color: "#004085",
        },
        icon: <FiCheckCircle size={12} />,
        label: "Confirmed",
      };

    case "pending":
    case "pe":
      return {
        style: {
          ...baseStyle,
          backgroundColor: "#fff3cd",
          color: "#856404",
        },
        icon: <FiAlertCircle size={12} />,
        label: "Pending",
      };

    case "cancelled":
    case "canceled":
      return {
        style: {
          ...baseStyle,
          backgroundColor: "#f8d7da",
          color: "#721c24",
        },
        icon: <FiAlertCircle size={12} />,
        label: "Cancelled",
      };

    default:
      return {
        style: {
          ...baseStyle,
          backgroundColor: "#e2e3e5",
          color: "#383d41",
        },
        icon: <FiPackage size={12} />,
        label: status,
      };
  }
};

  // Get all bookings from the API response
  const bookings = user.data || [];
  
  // Calculate stats
  const completedCount = bookings.filter((b) => {
    const status = String(b.status || '').toLowerCase();
    return status === 'completed' || status === 'co';
  }).length;
  
  const pendingCount = bookings.filter((b) => {
    const status = String(b.status || '').toLowerCase();
    return status === 'pending' || status === 'pe' || status === 'confirmed' || status === 'con';
  }).length;

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("userPhone");
    window.location.href = "/";
  };

  // Get the most recent booking for user display (or first booking if no date)
  const getLatestUserInfo = () => {
    if (bookings.length === 0) return { name: "Guest", email: "No email" };
    
    // Sort by created_at to get latest booking
    const sorted = [...bookings].sort((a, b) => {
      return new Date(b.created_at) - new Date(a.created_at);
    });
    const latest = sorted[0];
    return {
      name: latest.name || "Guest",
      email: latest.email || "No email provided"
    };
  };

  const userInfo = getLatestUserInfo();

  return (
    <div className="dashboard-container">
      {/* STICKY HEADER */}
      <header className="dashboard-header">
        <div className="logo-section">
          <h1 className="brand">Desire</h1>
          <p className="tagline">by Caravan Event Management</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <FiLogOut size={20} />
        </button>
      </header>

      {/* USER PROFILE CARD */}
      <div className="profile-card">
        <div className="profile-left">
          <div className="avatar-ring">
            <div className="avatar">
              <FiUser size={28} />
            </div>
          </div>
          <div className="user-info">
            <h3>{userInfo.name}</h3>
            <div className="user-contact">
              <FiMail size={12} />
              <span>{userInfo.email}</span>
            </div>
            <div className="user-contact">
              <FiPhone size={12} />
              <span>{user.phone || "No phone provided"}</span>
            </div>
          </div>
        </div>
        <div className="member-badge">
          <FiStar size={14} />
          <span>{bookings.length} Total Bookings</span>
        </div>
      </div>

      {/* QUICK STATS - 3 cards */}
      <div className="stats-grid-user">
        <div className="stat-card">
          <div className="stat-icon total">
            <FiPackage />
          </div>
          <div className="stat-details">
            <p className="stat-value">{bookings.length}</p>
            <span className="stat-label">Total Bookings</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon completed">
            <FiCheckCircle />
          </div>
          <div className="stat-details">
            <p className="stat-value">{completedCount}</p>
            <span className="stat-label">Completed</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon pending">
            <FiAlertCircle />
          </div>
          <div className="stat-details">
            <p className="stat-value">{pendingCount}</p>
            <span className="stat-label">In Progress</span>
          </div>
        </div>
      </div>

      {/* TAB NAVIGATION */}
      <div className="tabs-container">
        <button
          className={`tab-btn ${activeTab === "orders" ? "active" : ""}`}
          onClick={() => setActiveTab("orders")}
        >
          <FiShoppingBag />
          <span>My Bookings</span>
        </button>
      </div>

      {/* BOOKINGS SECTION */}
      {activeTab === "orders" && (
        <div className="orders-section">
          <div className="section-header">
            <h4>All Your Bookings</h4>
            <span className="booking-count">{bookings.length} bookings found</span>
          </div>

          <div className="orders-list">
            {bookings.length === 0 ? (
              <div className="empty-state">
                <FiPackage size={48} />
                <p>No bookings found</p>
                <button className="explore-btn" onClick={() => window.location.href = "/"}>
                  Book an Event
                </button>
              </div>
            ) : (
              bookings.map((booking, idx) => {
                const statusConfig = getStatusConfig(booking.status);
                return (
                  <div className="order-item" key={booking.id || idx}>
                    <div className="order-content">
                      <div className="order-header">
                        <h5>{booking.category || "Event"}</h5>
                      </div>
                      
                      <div className="order-meta">
                        <div className="meta-item">
                          <FiCalendar size={12} />
                          <span>Event Date: {formatDate(booking.event_date)}</span>
                        </div>
                        <div className="meta-item">
                          <FiClock size={12} />
                          <span>Event Time: {formatTime(booking.event_time)}</span>
                        </div>
                      </div>
                         <span style={statusConfig.style}>
  {statusConfig.icon}
  {statusConfig.label}
</span>
                      <div className="order-meta booking-time">
                        <div className="meta-item">
                          <FiCalendar size={12} />
                          <span>Booked on: {formatBookingDate(booking.created_at)}</span>
                        </div>
                      </div>

                      {booking.note && (
                        <p className="order-note">📝 {booking.note}</p>
                      )}
                                    
                  {/* AGENT DETAILS */}
<div
  style={{
    marginTop: "10px",
    padding: "10px",
    borderRadius: "8px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
  }}
>
  <p style={{ color: "#221616", fontSize: "13px", margin: "2px 0" }}>
    <strong style={{ color: "#221616" }}>Agent Name:</strong>{" "}
    {booking.agent_name || "Not Assigned"}
  </p>

  <p style={{ color: "#221616", fontSize: "13px", margin: "6px 0" }}>
    <strong style={{ color: "#221616" }}>Agent Phone:</strong>{" "}
    {booking.agent_phone || "N/A"}
  </p>

  {/* ACTION BUTTONS */}
  {booking.agent_phone && (
    <div style={{ marginTop: "8px", display: "flex", gap: "10px" }}>
      
      {/* CALL BUTTON */}
      <a
        href={`tel:${booking.agent_phone}`}
        style={{
          padding: "6px 10px",
          borderRadius: "6px",
          background: "#4CAF50",
          color: "#fff",
          fontSize: "12px",
          textDecoration: "none",
          fontWeight: "500",
        }}
      >
        📞 Call
      </a>

      {/* WHATSAPP BUTTON */}
      <a
        href={`https://wa.me/${booking.agent_phone}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          padding: "6px 10px",
          borderRadius: "6px",
          background: "#25D366",
          color: "#fff",
          fontSize: "12px",
          textDecoration: "none",
          fontWeight: "500",
        }}
      >
        💬 WhatsApp
      </a>

    </div>
  )}
</div>
                      
                      <div className="order-actions">
                        <button className="action-btn primary">Track Order</button>
                        <button className="action-btn secondary">Need Help</button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Delivery Update Banner */}
          <div className="promo-banner">
            <FiTruck size={20} />
            <div>
              <strong>Need help with your booking?</strong>
              <small>Contact our 24/7 support team</small>
            </div>
          </div>
        </div>
      )}

      {/* SUPPORT SECTION */}
      <div className="support-section">
        <div className="support-card">
          <FiHelpCircle size={24} />
          <div>
            <h5>24/7 Customer Support</h5>
            <p>Chat with our experts for any event queries</p>
          </div>
          <FiChevronRight />
        </div>
        <div className="support-card">
          <FiCreditCard size={24} />
          <div>
            <h5>Booking Summary</h5>
            <p>Download all your booking records</p>
          </div>
          <FiChevronRight />
        </div>
      </div>
    </div>
  );
}