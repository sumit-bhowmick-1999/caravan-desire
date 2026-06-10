import Navbar from "../components/Navbar";
import EventCard from "../components/EventCard";
import HeroSection from "../components/HeroSection";
import Services from "../components/Services";
import Footer from "../components/Footer";
import "./Home.css";
import { useRef } from "react";
import { Flame } from "lucide-react";

function Home() {

  const scrollRef = useRef(null);
    const isDown = useRef(false);
const startX = useRef(0);
const scrollLeft = useRef(0);

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth"
    });
  };

  


const handleMouseDown = (e) => {
  isDown.current = true;
  scrollRef.current.classList.add("active");
  startX.current = e.pageX - scrollRef.current.offsetLeft;
  scrollLeft.current = scrollRef.current.scrollLeft;
};

const handleMouseLeave = () => {
  isDown.current = false;
};

const handleMouseUp = () => {
  isDown.current = false;
};

const handleMouseMove = (e) => {
  if (!isDown.current) return;
  e.preventDefault();
  const x = e.pageX - scrollRef.current.offsetLeft;
  const walk = (x - startX.current) * 1.5; // speed
  scrollRef.current.scrollLeft = scrollLeft.current - walk;
};

  const events = [
    {
      image: "https://images.unsplash.com/photo-1602631985686-1bb0e6a8696e",
      title: "Birthday Party",
      feature1: "Up to 50 Guests",
      feature2: "Decoration + Cake",
      price: "14999",
      rating: "4.8"
    },
    {
      image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf",
      title: "Anniversary Celebration",
      feature1: "Romantic Setup",
      feature2: "Candlelight Dinner",
      price: "4999",
      rating: "4.5"
    },
    {
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952",
      title: "Baby Shower",
      feature1: "Theme Decor",
      feature2: "Photography Included",
      price: "9999",
      rating: "4.7"
    },
    {
      image: "https://images.unsplash.com/photo-1594736797933-d0d1d6bbdc88",
      title: "Naming Ceremony",
      feature1: "Traditional Setup",
      feature2: "Puja Arrangement",
      price: "2999",
      rating: "4.3"
    },
    {
      image: "https://images.unsplash.com/photo-1560448075-bb4caa6a43c1",
      title: "Housewarming",
      feature1: "Home Decoration",
      feature2: "Catering Available",
      price: "8999",
      rating: "4.6"
    },
  
{
  image: "https://images.unsplash.com/photo-1606800052052-a08af7148866",
  title: "Engagement Ceremony",
  feature1: "Ring Ceremony Setup",
  feature2: "Decoration + Photography",
  price: "15999",
  rating: "4.9"
},

{
  image: "https://images.unsplash.com/photo-1559622214-f8a9850965bb",
  title: "Kitty Party",
  feature1: "Indoor Fun Games",
  feature2: "Snacks + Decor",
  price: "2999",
  rating: "4.3"
},
{
  image: "https://images.unsplash.com/photo-1603297631958-7b8b2f8f2e6f",
  title: "Puja Festival",
  feature1: "Pandit + Ritual Setup",
  feature2: "Decoration + Prasad",
  price: "9999",
  rating: "4.8"
}
  ];

  return (
    <>
      <Navbar />
      <br/>
      <HeroSection />
      <Services/>

 {/* HIDE AREA 
      <div className="home-container">
        <h2 className="section-title" style={{ color: "#670626" }} >
          <Flame className="title-icon" />
          Best Sellers...
        </h2>
        <div className="slider-wrapper">      
        <div
  className="event-slider"
  ref={scrollRef}
  onMouseDown={handleMouseDown}
  onMouseLeave={handleMouseLeave}
  onMouseUp={handleMouseUp}
  onMouseMove={handleMouseMove}
>
            {events.map((event, index) => (
              <EventCard key={index} {...event} />
            ))}
        </div>
        <p className="swipe-hint">← Swipe to explore →</p>
        </div>
      </div>
*/}
<Footer/>
     
    </>
  );
}

export default Home;