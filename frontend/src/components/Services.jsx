import "./Services.css";
import {
  FaUser,
  FaHeart,
  FaStar,
  FaCrown,
  FaGift,
} from "react-icons/fa";
import {
  Cake,
  Heart,
  Baby,
  Gift,
  Home,
  Users,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const menuItems = [
  {
    icon: <Cake />,
    label: "Birthday",
    image: "https://images.unsplash.com/photo-1513151233558-d860c5398176",
  },
  {
    icon: <FaHeart />,
    label: "Anniversary",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486",
  },
  {
    icon: <Baby />,
    label: "Baby Shower",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  },
  {
    icon: <FaUser />,
    label: "Naming Ceremony",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
  },
  {
    icon: <Home />,
    label: "Housewarming",
    image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4",
  },

  {
    icon: <Heart />,
    label: "Engagement",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
  },
 
  {
    icon: <Users />,
    label: "Kitty Party",
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1",
  },
  {
    icon: <Sparkles />,
    label: "Puja Festivals",
    image: "https://images.unsplash.com/photo-1600100591924-ccf1c1f7c53d",
  },
];

function Services() {

  const navigate = useNavigate();


  return (
    <div className="service-bar">

      

      {/* GRID */}
       <div className="service-menu-grid">
        {menuItems.map((item, index) => (
          <div
            className="service-menu-card"
            key={index}
            onClick={() => {
              if (item.label === "Birthday") {
                navigate("/birthday");
              }
              else if (item.label === "Baby Shower"){
                 navigate("/baby");
              }
            }}
          >
            <div
              className="circle-bg"
              style={{ backgroundImage: `url(${item.image})` }}
            ></div>

            <div className="circle-overlay"></div>

            <div className="circle-content">
              <div className="service-icon">{item.icon}</div>
              <div className="service-label">{item.label}</div>
            </div>
          </div>
        ))}
      </div>
<br/>
<br/>
<br/>
<br/>
      {/* HEADER */}
      <div className="service-container">
        <FaGift />
        <h2>Our Services...</h2>
      </div>
    </div>
  );
}

export default Services;