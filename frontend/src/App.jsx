import { Routes, Route } from "react-router-dom";
import "./App.css";
<App className="css"></App>
import Home from "./pages/Home";
import Birthday from "./pages/Birthday";
import Baby from "./pages/Baby";
import Admin from "./pages/Admin"; 
import UserDashboard from "./pages/UserDashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/birthday" element={<Birthday />} />
       <Route path="/baby" element={<Baby />} />
      <Route path="/admin" element={<Admin />} /> 
      <Route path="/dashboard" element={<UserDashboard />} />
    </Routes>
  );
}

export default App;