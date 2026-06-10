import "./Navbar.css";
import {
  Cake,
  Heart,
  Baby,
  Gift,
  Home,
  PartyPopper,
  Users,
  Sparkles,
} from "lucide-react";

const menuItems = [
  {
    name: "Birthday",
    icon: <Cake size={18} />,
    bg: "https://images.unsplash.com/photo-1513151233558-d860c5398176",
  },
  {
    name: "Anniversary",
    icon: <Heart size={18} />,
    bg: "https://images.unsplash.com/photo-1529636798458-92182e662485",
  },
  {
    name: "Baby Shower",
    icon: <Baby size={18} />,
    bg: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  },
  {
    name: "Naming Ceremony",
    icon: <Gift size={18} />,
    bg: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622",
  },
  {
    name: "Housewarming",
    icon: <Home size={18} />,
    bg: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4",
  },
  
  {
    name: "Engagement",
    icon: <Heart size={18} />,
    bg: "https://images.unsplash.com/photo-1519741497674-611481863552",
  },
 
  {
    name: "Kitty Party",
    icon: <Users size={18} />,
    bg: "https://images.unsplash.com/photo-1505238680356-667803448bb6",
  },
  {
    name: "Puja Festivals",
    icon: <Sparkles size={18} />,
    bg: "https://images.unsplash.com/photo-1605379399642-870262d3d051",
  },
];

function Navbar() {
  return (
    <div className="navbar">

      {/* LOGO */}
      <div className="logo-container">
        <img
          src="https://i.ibb.co/JjrwLWrs/new-logo.png"
          alt="logo"
        />
      </div>

      {/* GRID */}
      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <div
            className="menu-card"
            key={index}
             style={{
      backgroundImage: `url(${item.bg})`,
      animationDelay: `${index * 0.3}s`
    }}
          >
            <div className="overlay"></div>

            <div className="content">
              <div className="icon">{item.icon}</div>

              {/* LETTER VERTICAL */}
              <div className="label">
                {item.name.toUpperCase().split("").map((char, i) => (
                  <span key={i}>
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Navbar;