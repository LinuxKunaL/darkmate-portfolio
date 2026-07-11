import { Routes, Route, BrowserRouter } from "react-router-dom";

import Home from "@pages/home";
import Services from "@pages/services";

import Navbar from "@components/layout/Navbar";
import Footer from "@components/layout/Footer";
import ScrollToTop from "@components/motion/ScrollToTop";

function App() {
  return (
    <div className="min-h-screen relative w-full flex flex-col items-center overflow-x-hidden">
        {/* Animated grid background */}
        <div className="animated-bg" />

        {/* Global Orbs */}
        <div className="absolute top-[20%] left-[10%] pointer-events-none opacity-20">
          <div className="w-64 h-64 bg-white/5 blur-[100px] rounded-full" />
        </div>
        <div className="absolute top-[60%] right-[5%] pointer-events-none opacity-10">
          <div className="w-96 h-96 bg-white/5 blur-[120px] rounded-full" />
        </div>
        <div className="absolute top-[90%] left-[15%] pointer-events-none opacity-15">
          <div className="w-80 h-80 bg-white/5 blur-[110px] rounded-full" />
        </div>

        {/* Noise texture overlay */}
        <div className="noise-overlay" />

        <BrowserRouter>
          <ScrollToTop />
          <div className="container sticky top-0 z-50">
            <Navbar />
          </div>
          <div className="container relative z-10 flex-1 flex flex-col">
            <Routes>
              <Route index Component={Home} />
              <Route path="services" Component={Services} />
            </Routes>
            <Footer />
          </div>
        </BrowserRouter>
      </div>
  );
}

export default App;
