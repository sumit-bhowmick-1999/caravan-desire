import { useState } from "react";
import "./Birthday.css";
import BookingForm from "../components/BookingForm";
import { FaBirthdayCake, FaCalendarAlt, FaGift, FaGlassCheers } from "react-icons/fa";
import { Sparkles } from "lucide-react";
import { useRef, useEffect } from "react";

// 20+ high-quality images (Unsplash & Pexels style)
const allImages = [
  "https://images.unsplash.com/photo-1602631985686-1bb0e6a8696e?w=600",
  "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600",
  "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600",
  "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=600",  
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600",
  
  "https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=600",
  "https://images.unsplash.com/photo-1587560699334-bea93391dcef?w=600",
  "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=600",
  "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600",
  "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=600",
  
  "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=600",
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600",
  "https://images.unsplash.com/photo-1534787238916-9ba6764efd4f?w=600",
  "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600",
  "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=600",
  "https://images.unsplash.com/photo-1499364615650-ec38552f4f34?w=600",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
  "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=600",
  "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600",
];


const moreBirthdayImages = [
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600",
  "https://images.unsplash.com/photo-1503428593586-e225b39bddfe?w=600",
  "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600",
  "https://images.unsplash.com/photo-1541976844346-f18aeac57b06?w=600",
  "https://images.unsplash.com/photo-1521305916504-4a1121188589?w=600",
  "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=600",
  "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=600",
  "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600",
  "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=600",
  "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=600",
];

// Birthday Packages (core service) — no prices
const products = [
  {
    id: 1,
    name: "✨ Birthday Decoration Combo",
    image: allImages[0],
    description: "Complete birthday setup with premium balloons, fairy lights, glitter banners & a magical entrance.",
  },
  {
    id: 2,
    name: "🎈 Balloon Wonderland",
    image: allImages[1],
    description: "Organic balloon arches, confetti balloons & ceiling canopy. Perfect for kids & adults.",
  },
  {
    id: 3,
    name: "🌟 Theme Party Setup",
    image: allImages[2],
    description: "Hollywood, Jungle, Unicorn or Royal theme — fully customized decor & props.",
  },
   {
    id: 4,
    name: "✨ Birthday Decoration Combo",
    image: allImages[0],
    description: "Complete birthday setup with premium balloons, fairy lights, glitter banners & a magical entrance.",
  },
   
 
];

const feedbacks = [
  { id: 1, name: "Priya Sharma", rating: 5, text: "Absolutely stunning decoration! My daughter felt like a princess. Professional team, on time. ⭐" },
  { id: 2, name: "Rahul Mehta", rating: 5, text: "Best birthday experience. The drag & drop customizer helped me design exactly what I wanted. Highly recommend!" },
  { id: 3, name: "Anjali Nair", rating: 4.9, text: "Attention to detail was incredible. They even added extra lights without charging. Will book again!" },
  { id: 4, name: "Kunal Verma", rating: 5, text: "Super responsive team. My guests thought it was a professional event planner. 10/10!" },
];

function Birthday() {
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [dragItems, setDragItems] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [customMessage, setCustomMessage] = useState("");
  const [showForm, setShowForm] = useState(false);
  const isMobile = window.innerWidth < 768;

  const scrollRef = useRef(null);

useEffect(() => {
  const container = scrollRef.current;
  if (!container) return;

  const interval = setInterval(() => {
    container.scrollBy({
      left: 300,
      behavior: "smooth",
    });

    // reset to start when end reached
    if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
      container.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, 3000);

  return () => clearInterval(interval);
}, []);

  // Drag & Drop Customization Handlers
  const handleDragStart = (e, imgUrl) => {
    e.dataTransfer.setData("text/plain", imgUrl);
    setIsDragging(true);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const imgUrl = e.dataTransfer.getData("text/plain");
    if (imgUrl && !dragItems.includes(imgUrl)) {
      setDragItems([...dragItems, imgUrl]);
    }
    setIsDragging(false);
  };

  const removeCustomItem = (imgToRemove) => {
    setDragItems(dragItems.filter((img) => img !== imgToRemove));
  };



  return (
    <div className="birthday-page">
      {/* Hero / main package section */}
      <div className="hero-badge">
       <span className="badge d-flex align-items-center">
  <FaBirthdayCake size={18} className="me-2" />
  Premium Birthday Services
</span>
        <h1>Celebrate <span className="gradient-text">Magically</span></h1>
        <p className="subhead">Tailored decorations • Expert planners • Unforgettable moments</p>
      </div>

      {/* MAIN PRODUCT SHOWCASE - BDAY PACKAGE */}
      <div className="product-main">
        <div className="left">
          <img src={selectedProduct.image} alt={selectedProduct.name} />
          <div className="image-gallery-thumbs">
            {products.map((p) => (
              <div key={p.id} className="thumb-img" onClick={() => setSelectedProduct(p)}>
                <img src={p.image} alt={p.name} />
              </div>
            ))}
          </div>
        </div>

        <div className="right">
          <h2>{selectedProduct.name}</h2>
          <div className="rating-stars">
            <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star-half-alt"></i>
          <span style={{ color: "#670626", fontWeight: "600" }}>
  4.9 (320+ reviews)
</span>
          </div>
          <p className="description">{selectedProduct.description}</p>
          <ul className="feature-list">
            <li><i className="fas fa-check-circle"></i> Premium quality decor & materials</li>
            <li><i className="fas fa-check-circle"></i> Professional on-site setup & cleanup</li>
            <li><i className="fas fa-check-circle"></i> Same-day & midnight delivery available</li>
            <li><i className="fas fa-check-circle"></i> Personalized theme consultation</li>
          </ul>
         
        </div>
      </div>



{/* MORE BIRTHDAY IMAGES (independent gallery) */}
<div className="more-images-section">
 <h3
  className="section-title d-flex align-items-center"
  style={{ color: "#670626", fontSize: "18px" }}
>
  <FaGift size={30} style={{ marginRight: "8px" }} />
  Birthday Decoration Inspirations
</h3>

  <div className="more-images-grid">
    {moreBirthdayImages.map((img, idx) => (
      <div key={idx} className="more-img-card">
        <img src={img} alt={`birthday-${idx}`} />
      </div>
    ))}
  </div>
</div>




      {/* 1. WHAT SERVICES WE PROVIDE */}
      <div className="info-block services-block">
        <div className="block-header">
          <i className="fas fa-concierge-bell"></i>
          <h2>What We Provide</h2>
        </div>
        <div className="services-grid">
          <div className="service-card"><i className="fas fa-balloon"></i><h4>Balloon Artistry</h4><p>Organic arches, columns, confetti balloons & foil characters</p></div>
          <div className="service-card"><i className="fas fa-lightbulb"></i><h4>LED & Fairy Lights</h4><p>Warm twinkling lights, curtain lights, neon signs & letter lamps</p></div>
          <div className="service-card"><i className="fas fa-crown"></i><h4>Theme Design</h4><p>Custom backdrops, props, table settings & themed cutouts</p></div>
          <div className="service-card"><i className="fas fa-cake-candles"></i><h4>Sweet Table Setup</h4><p>Cake table styling, dessert bar, macaron towers & more</p></div>
          <div className="service-card"><i className="fas fa-music"></i><h4>Entertainment</h4><p>DJ, magician, face painting or photo booth (optional)</p></div>
          <div className="service-card"><i className="fas fa-calendar-check"></i><h4>Full Coordination</h4><p>End-to-end planning, timeline management & vendor liaison</p></div>
        </div>
      </div>

      {/* 2. HOW USER CAN BOOK OUR SERVICES */}
      <div className="info-block booking-block">
        <div className="block-header">
          <i className="fas fa-calendar-alt"></i>
          <h2>How to Book?</h2>
        </div>
        <div className="steps-container">
          <div className="step"><div className="step-num">1</div><h4>Choose Package</h4><p>Select from our signature birthday combos</p></div>
          <div className="step"><div className="step-num">2</div><h4>Customize (Drag & Drop)</h4><p>Drag extra decor elements to your custom box below</p></div>
          <div className="step"><div className="step-num">3</div><h4>Share Details</h4><p>Fill date, time & special requests via quick form</p></div>
          <div className="step"><div className="step-num">4</div><h4>Confirm & Celebrate</h4><p>Our team confirms & brings the magic on your day</p></div>
        </div>
      </div>

      {/* DRAG & DROP CUSTOMIZATION SECTION */}
      <div className="drag-drop-section">
        <div className="block-header">
          <i className="fas fa-arrows-alt"></i>
        <h2 className="d-flex align-items-center">
  <Sparkles size={30} style={{ marginRight: "8px", color: "#670626" }} />
  Customize Your Package — Drag & Drop
</h2>
        </div>
      <p className="drag-desc">
  {isMobile
    ? "Tap any item to add it to your custom box"
    : "Drag any image into the “My Custom Box”"}
</p>
        <div className="drag-layout">
          <div className="drag-gallery">
            <h4><i className="fas fa-images"></i> Decor Elements Gallery</h4>
            <div className="gallery-drag-items">
              {allImages.slice(0, 16).map((img, idx) => (
                
                <div
  key={idx}
  className="draggable-img"
  draggable={!isMobile}
  onDragStart={(e) => handleDragStart(e, img)}
  onClick={() => {
    if (isMobile && !dragItems.includes(img)) {
      setDragItems([...dragItems, img]);
    }
  }}
>
                  <img src={img} alt={`decor-${idx}`} />
                  <span className="drag-icon"><i className="fas fa-hand-paper"></i></span>
                </div>
              ))}
            </div>
          </div>
          <div
            className={`custom-dropzone ${isDragging ? "dragover-active" : ""}`}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <h4><i className="fas fa-box-open"></i> My Custom Box</h4>
            {dragItems.length === 0 ? (
              <div className="empty-drop"><i className="fas fa-cloud-upload-alt"></i><p>Drag & drop decor elements here</p></div>
            ) : (
              <div className="custom-items-list">
                {dragItems.map((item, idx) => (
                  <div key={idx} className="custom-item">
                    <img src={item} alt="custom" />
                    <button className="remove-item" onClick={() => removeCustomItem(item)}><i className="fas fa-times-circle"></i></button>
                  </div>
                ))}
              </div>
            )}
            {dragItems.length > 0 && <p className="save-note">✓ Your custom selections will be sent to our designer!</p>}
          
            <button 
  className="btn-primary btn-large d-flex align-items-center"
  onClick={() => setShowForm(true)}
>
  <FaGlassCheers size={30} style={{ marginRight: "8px" }} />
  Start Planning Now
</button>
          </div>



        </div>
      </div>

      {/* 3. USER FEEDBACK SECTION */}
      <div className="feedback-section">
        <div className="block-header">
          <i className="fas fa-comment-dots"></i>
          <h2>Happy Birthday Memories</h2>
        </div>
        <div className="feedback-grid" ref={scrollRef}>
          {feedbacks.map((fb) => (
            <div key={fb.id} className="feedback-card">
              <div className="feedback-header">
                <div className="user-avatar"><i className="fas fa-user-circle"></i></div>
                <div><h4>{fb.name}</h4><div className="stars">{Array.from({ length: Math.floor(fb.rating) }).map((_, i) => <i key={i} className="fas fa-star"></i>)}{fb.rating % 1 !== 0 && <i className="fas fa-star-half-alt"></i>}</div></div>
              </div>
              <p className="feedback-text">“{fb.text}”</p>
              <i className="fas fa-quote-right quote-icon"></i>
            </div>
          ))}
        </div>
        <div className="more-reviews">⭐ 4.9 average from 1,200+ happy celebrations</div>
      </div>


      <BookingForm 
  isOpen={showForm} 
  onClose={() => setShowForm(false)} 
   customItems={dragItems}
   category="birthday"
/>
    </div>
  );
}

export default Birthday;