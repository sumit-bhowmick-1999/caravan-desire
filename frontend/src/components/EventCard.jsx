import "./EventCard.css";
import { Users, Sparkles, Star } from "lucide-react";

function EventCard({ image, title, feature1, feature2, price, rating }) {
  return (
    <div className="event-card">
      
      {/* IMAGE */}
      <div className="card-image">
        <img src={image} alt={title} />
        <div className="overlay"></div>

        {/* PRICE */}
        <div className="price">Starts From ₹{price}</div>
      </div>

      {/* CONTENT */}
      <div className="event-content">
        <h3>{title}</h3>

        {/* FEATURES */}
        <div className="meta">
          <span><Users size={14} /> {feature1}</span>
          <span><Sparkles size={14} /> {feature2}</span>
        </div>

        {/* BOTTOM */}
        <div className="bottom">
          <div className="rating">
            Feedback
            <Star size={14} fill="#facc15" stroke="#facc15" />
            {rating}
          </div>

          <button className="book-btn">Book Now</button>
        </div>
      </div>

    </div>
  );
}

export default EventCard;