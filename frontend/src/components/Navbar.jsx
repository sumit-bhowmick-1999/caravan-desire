import "./Navbar.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiX,
  FiUser,
  FiHeadphones,
  FiTag,
} from "react-icons/fi";

function Navbar() {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);
  const navigate = useNavigate();

  const menuItems = [
    { label: "Birthday", path: "/birthday" },
    { label: "Anniversary", path: "/anniversary" },
    { label: "Baby Shower", path: "/baby-shower" },
    { label: "Naming Ceremony", path: "/naming" },
    { label: "Housewarming", path: "/housewarming" },
    { label: "Engagement", path: "/engagement" },
    { label: "Kitty Party", path: "/kitty-party" },
    { label: "Puja Festivals", path: "/puja" },
  ];

  const handleSearch = (value) => {
    setQuery(value);

    if (!value.trim()) {
      setFiltered([]);
      return;
    }

    const results = menuItems.filter((item) =>
      item.label.toLowerCase().includes(value.toLowerCase())
    );

    setFiltered(results);
  };

  const handleSelect = (item) => {
    setQuery("");
    setFiltered([]);
    navigate(item.path);
  };

  return (
    <div className="navbar">
<br/><br/>
      {/* 🔍 SEARCH + ICON ROW */}
      <div className="search-row">

        {/* SEARCH */}
        <div className="search-container">

          <FiSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search events..."
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
          />

          {query && (
            <FiX
              className="clear-btn"
              onClick={() => {
                setQuery("");
                setFiltered([]);
              }}
            />
          )}

          {filtered.length > 0 && (
            <div className="search-dropdown">
              {filtered.map((item, index) => (
                <div
                  key={index}
                  className="dropdown-item"
                  onClick={() => handleSelect(item)}
                >
                  <FiSearch style={{ marginRight: "8px" }} />
                  {item.label}
                </div>
              ))}
            </div>
          )}

        </div>

        {/* RIGHT ICONS */}
        <div className="nav-icons">

          <div className="nav-icon" onClick={() => navigate("/account")}>
            <FiUser />
            <span>Account</span>
          </div>

          <div className="nav-icon" onClick={() => navigate("/support")}>
            <FiHeadphones />
            <span>Support</span>
          </div>

          <div className="nav-icon" onClick={() => navigate("/offers")}>
            <FiTag />
            <span>Offers</span>
          </div>

        </div>

      </div>
<br/><br/>
{/* LOGO */}
      <div className="logo-container">   
        <img
          src="https://i.ibb.co/TBKvNG6p/CARAVAN-Desire.png"
          alt="logo"
        />
      </div>
      <br/><br/>
    </div>
  );
}

export default Navbar;