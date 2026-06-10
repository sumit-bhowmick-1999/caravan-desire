import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import Services from "../components/Services";
import Footer from "../components/Footer";
import "./Home.css";

function Home() {

  return (
    <>
      <Navbar />
      <HeroSection />
      <Services/>
      <Footer/>
    </>
  );
}

export default Home;