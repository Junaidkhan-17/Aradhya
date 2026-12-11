
import { BrowserRouter, Routes, Route } from "react-router-dom";
// Pages
import Home from "./Pages/Home";
import Jewellery from "./Pages/Jewellery";
import Banking from "./Pages/Banking";
import Astrology from "./Pages/Astrology";

// Global Components
//import Navbar from "./components/Navbar/Navbar";
//import Footer from "./components/Footer/Footer";

function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/banking" element={<Banking />} />
        <Route path="/jewellery" element={<Jewellery />} />
        <Route path="/astrology" element={<Astrology />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
