import { useEffect, useState } from "react";
import "./Admin.css";
import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaCalendarAlt,
  FaClock,
  FaSearch,
  FaFilter,
  FaCheckCircle,
  FaHourglassHalf,
  FaCalendarCheck,
  FaRegCalendarPlus,
  FaRegClock,
  FaStickyNote,
  FaPalette,
  FaArrowUp,
  FaSpinner,
  FaEdit,
  FaSave,
  FaTimes,
  FaTag,
} from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { MdCall, MdEmail } from "react-icons/md";

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [now, setNow] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [previewImg, setPreviewImg] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(null);
  const [categories, setCategories] = useState([]);
  const [editingAgent, setEditingAgent] = useState(null);
const [agentData, setAgentData] = useState({
  name: "",
  phone: ""
});

const startEditAgent = (booking) => {
  setEditingAgent(booking.id);
  setAgentData({
    name: booking.agent_name || "",
    phone: booking.agent_phone || ""
  });
};


const saveAgent = async (id) => {
  try {
    const res = await fetch("https://comjoyinfo.co.in/event/backend/update-status.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
        agent_name: agentData.name,
        agent_phone: agentData.phone,
      }),
    });

    const result = await res.json();

    if (result.success) {
      setBookings(prev =>
        prev.map(b =>
          b.id === id
            ? { ...b, agent_name: agentData.name, agent_phone: agentData.phone }
            : b
        )
      );
      setEditingAgent(null);
    }
  } catch (err) {
    console.error(err);
  }
};



  // ⏱️ LIVE CLOCK
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // 📡 FETCH DATA
  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://comjoyinfo.co.in/event/backend/get-bookings.php");
      const data = await res.json();
      setBookings(data);
      
      // Extract unique categories
      const uniqueCategories = [...new Set(data.map(b => b.category).filter(c => c))];
      setCategories(uniqueCategories);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // 🏷️ UPDATE STATUS IN DATABASE
  const updateStatus = async (id, newStatus) => {
    setUpdatingStatus(id);
    try {
      const res = await fetch("https://comjoyinfo.co.in/event/backend/update-status.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, status: newStatus }),
      });
      
      const result = await res.json();
      
      if (result.success) {
        // Update local state
        setBookings(prev => 
          prev.map(b => 
            b.id === id ? { ...b, status: newStatus } : b
          )
        );
      } else {
        console.error("Update failed:", result.error);
      }
    } catch (err) {
      console.error("Update error:", err);
    } finally {
      setUpdatingStatus(null);
    }
  };

  // Get status badge color
  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case "pending": return "#f59e0b";
      case "confirmed": return "#3b82f6";
      case "completed": return "#10b981";
      case "cancelled": return "#ef4444";
      default: return "#6b7280";
    }
  };

  const getStatusIcon = (status) => {
    switch(status?.toLowerCase()) {
      case "pending": return FaHourglassHalf;
      case "confirmed": return FaCalendarCheck;
      case "completed": return FaCheckCircle;
      case "cancelled": return FaTimes;
      default: return FaHourglassHalf;
    }
  };

  const openPreview = (img) => {
    setPreviewImg(img);
  };

  // Format date nicely
  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return "N/A";
    return timeStr.slice(0, 5);
  };

  const formatDateTime = (dateTimeStr) => {
    if (!dateTimeStr) return "N/A";
    const date = new Date(dateTimeStr);
    return date.toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // 🔍 FILTER + SEARCH
  const filtered = bookings.filter(b => {
    const matchesSearch = 
      (b.name?.toLowerCase().includes(search.toLowerCase()) ||
      b.phone?.includes(search) ||
      b.email?.toLowerCase().includes(search.toLowerCase()));
    
    const matchesStatus = filter === "All" || (b.status || "Pending") === filter;
    
    const matchesCategory = categoryFilter === "All" || b.category === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Stats calculation
  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => (b.status || "Pending") === "Pending").length,
    confirmed: bookings.filter(b => b.status === "Confirmed").length,
    completed: bookings.filter(b => b.status === "Completed").length,
    cancelled: bookings.filter(b => b.status === "Cancelled").length,
  };

  // Status options for dropdown
  const statusOptions = ["Pending", "Confirmed", "Completed", "Cancelled"];

  if (loading) {
    return (
      <div className="admin-container loading-container">
        <div className="loading-spinner">
          <FaSpinner className="spinner-icon" />
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // 📞 CALL
  const handleCall = (phone) => {
    if (!phone) return;
    window.open(`tel:${phone}`);
  };

  // 💬 WHATSAPP
  const handleWhatsApp = (phone, name) => {
    if (!phone) return;

    const message = `Hello ${name}, regarding your event booking with Caravan Desire 🎉`;
    const encodedMsg = encodeURIComponent(message);

    window.open(`https://wa.me/91${phone}?text=${encodedMsg}`, "_blank");
  };

  // 📧 EMAIL
  const handleEmail = (email, name) => {
    if (!email) return;

    const subject = encodeURIComponent("Regarding Your Event Booking");
    const body = encodeURIComponent(`Hello ${name},\n\nWe are contacting you regarding your booking.\n\nThank you!`);

    window.open(`mailto:${email}?subject=${subject}&body=${body}`);
  };

  return (
    <div className="admin-container">
      {/* ANIMATED BACKGROUND */}
      <div className="bg-gradient">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* HEADER */}
      <div className="admin-header">
        <div className="header-left">
          <div className="logo">
            <FaCalendarAlt />
            <span>Caravan Desire</span>
          </div>
          <h1>Admin Dashboard</h1>
        </div>

        <div className="live-time">
          <div className="time-card">
            <FaClock />
            <span>{now.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="stats-grid-admin">
        <div className="stat-card-admin total">
          <div className="stat-icon">
            <FaRegCalendarPlus />
          </div>
          <div className="stat-info">
            <h3>Total Bookings</h3>
            <p>{stats.total}</p>
          </div>
        </div>
        <div className="stat-card-admin pending">
          <div className="stat-icon">
            <FaHourglassHalf />
          </div>
          <div className="stat-info">
            <h3>Pending</h3>
            <p>{stats.pending}</p>
          </div>
        </div>
        <div className="stat-card-admin confirmed">
          <div className="stat-icon">
            <FaCalendarCheck />
          </div>
          <div className="stat-info">
            <h3>Confirmed</h3>
            <p>{stats.confirmed}</p>
          </div>
        </div>
        <div className="stat-card-admin completed">
          <div className="stat-icon">
            <FaCheckCircle />
          </div>
          <div className="stat-info">
            <h3>Completed</h3>
            <p>{stats.completed}</p>
          </div>
        </div>
      </div>

      {/* SEARCH + FILTERS */}
      <div className="controls">
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by name, phone, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-box">
          <FaFilter />
          <select onChange={(e) => setFilter(e.target.value)} value={filter}>
            <option>All</option>
            <option>Pending</option>
            <option>Confirmed</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>
        </div>

        {categories.length > 0 && (
          <div className="filter-box category-filter">
            <FaTag />
            <select onChange={(e) => setCategoryFilter(e.target.value)} value={categoryFilter}>
              <option>All</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* RESULTS COUNT */}
      <div className="results-count">
        <p>Showing {filtered.length} of {bookings.length} bookings</p>
      </div>

      {/* CARDS GRID */}
      <div className="cards-grid">
        {filtered.map((b, i) => {
          const currentStatus = b.status || "Pending";
          const StatusIcon = getStatusIcon(currentStatus);
          const statusColor = getStatusColor(currentStatus);
          const isUpdating = updatingStatus === b.id;

          return (
            <div key={b.id || i} className="card">
              <div className="card-glow"></div>
              
              <div className="status-badge editable-status" style={{ backgroundColor: statusColor + "20", color: statusColor }}>
                <StatusIcon />
                {isUpdating ? (
                  <FaSpinner className="spinning" />
                ) : (
                  <select 
                    value={currentStatus}
                    onChange={(e) => updateStatus(b.id, e.target.value)}
                    className="status-select"
                    style={{ color: statusColor, borderColor: statusColor + "40" }}
                  >
                    {statusOptions.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                )}
              </div>

              <div className="card-header">
                <div className="avatar">
                  <FaUser />
                </div>
                <div className="header-info">
                  <h2>{b.name}</h2>
                  {b.category && (
                    <span className="category-tag" style={{ backgroundColor: "#f0f0f0", padding: "2px 8px", borderRadius: "12px", fontSize: "11px" }}>
                      <FaTag size={10} style={{ marginRight: "4px" }} />
                      {b.category}
                    </span>
                  )}
                </div>
              </div>

              <div className="card-details">
                <div className="detail-item">
                  <FaPhone />
                  <span>{b.phone}</span>
                </div>
                <div className="detail-item">
                  <FaEnvelope />
                  <span>{b.email}</span>
                </div>
              </div>

              <div className="agent-section">
  <div className="section-title">
    <FaUser />
    <span>Assigned Agent</span>
  </div>

  {editingAgent === b.id ? (
    <>
      <input
        type="text"
        placeholder="Agent Name"
        value={agentData.name}
        onChange={(e) =>
          setAgentData({ ...agentData, name: e.target.value })
        }
      />

      <input
        type="text"
        placeholder="Agent Phone"
        value={agentData.phone}
        onChange={(e) =>
          setAgentData({ ...agentData, phone: e.target.value })
        }
      />

      <button onClick={() => saveAgent(b.id)}>
        <FaSave /> Save
      </button>

      <button onClick={() => setEditingAgent(null)}>
        <FaTimes /> Cancel
      </button>
    </>
  ) : (
    <>
      <p style={{ color: "white" }}>
  <strong>Name:</strong> {b.agent_name || "Not Assigned"}
</p>

<p style={{ color: "white" }}>
  <strong>Phone:</strong> {b.agent_phone || "N/A"}
</p>

      <button onClick={() => startEditAgent(b)}>
        <FaEdit /> Assign / Edit
      </button>
    </>
  )}
</div>

              <div className="action-buttons">
                <button onClick={() => handleCall(b.phone)} className="action-btn call">
                  <MdCall />
                </button>

                <button onClick={() => handleWhatsApp(b.phone, b.name)} className="action-btn whatsapp">
                  <FaWhatsapp />
                </button>

                <button onClick={() => handleEmail(b.email, b.name)} className="action-btn email">
                  <MdEmail />
                </button>
              </div>

              <div className="time-section">
                <div className="section-title">
                  <FaCalendarAlt />
                  <span>Event Details</span>
                </div>
                <div className="time-details">
                  <div className="time-row">
                    <FaRegCalendarPlus />
                    <div>
                      <p className="time-label">Date</p>
                      <p className="time-value">{formatDate(b.event_date)}</p>
                    </div>
                  </div>
                  <div className="time-row">
                    <FaRegClock />
                    <div>
                      <p className="time-label">Time</p>
                      <p className="time-value">{formatTime(b.event_time)}</p>
                    </div>
                  </div>
                </div>
              </div>
<br/>
              <div className="time-section-admin">
                <div className="section-title">
                  <FaClock />
                  <span>Booking Info</span>
                </div>
                <div className="booking-detail-admin">
                  <p className="booking-time-admin">{formatDateTime(b.created_at)}</p>
                </div>
              </div>

              {b.note && (
                <div className="note-section-admin">
                  <FaStickyNote />
                  <p>{b.note}</p>
                </div>
              )}

              {b.custom_items && (() => {
                let items = [];

                try {
                  items = JSON.parse(b.custom_items);
                } catch {
                  items = [];
                }

                if (!items.length) return null;

                return (
                  <div className="custom-section">
                    <div className="section-title">
                      <FaPalette />
                      <span>Custom Decorations</span>
                    </div>

                    <div className="custom-grid">
                      {items.map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt="custom"
                          className="custom-thumb"
                          onClick={() => openPreview(img)}
                        />
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          );
        })}
      </div>

      {/* SCROLL TO TOP */}
      {showScrollTop && (
        <button className="scroll-top" onClick={scrollToTop}>
          <FaArrowUp />
        </button>
      )}

      {previewImg && (
        <div className="image-preview" onClick={() => setPreviewImg(null)}>
          <img src={previewImg} alt="preview" />
        </div>
      )}
    </div>
  );
}