import { Routes, Route, BrowserRouter } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";

import Home from "@pages/home";
import Services from "@pages/services";

import Navbar from "@components/layout/Navbar";
import Footer from "@components/layout/Footer";
import CursorSpotlight from "@components/motion/CursorSpotlight";
import SmoothScroll from "@components/motion/SmoothScroll";
import Parallax from "@components/motion/Parallax";

function App() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 5000], [0, -500]);

  return (
    <SmoothScroll>
      <div className="min-h-screen relative w-full flex flex-col items-center overflow-x-hidden">
        {/* Animated grid background with parallax */}
        <motion.div 
          className="animated-bg" 
          style={{ y: bgY }}
        />
        
        {/* Global Parallax Orbs */}
        <Parallax offset={100} className="absolute top-[20%] left-[10%] pointer-events-none opacity-20">
          <div className="w-64 h-64 bg-white/5 blur-[100px] rounded-full" />
        </Parallax>
        <Parallax offset={-150} className="absolute top-[60%] right-[5%] pointer-events-none opacity-10">
          <div className="w-96 h-96 bg-white/5 blur-[120px] rounded-full" />
        </Parallax>
        <Parallax offset={200} className="absolute top-[90%] left-[15%] pointer-events-none opacity-15">
          <div className="w-80 h-80 bg-white/5 blur-[110px] rounded-full" />
        </Parallax>

        {/* Noise texture overlay */}
        <div className="noise-overlay" />
        {/* Cursor spotlight effect */}
        <CursorSpotlight />

        <BrowserRouter>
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
    </SmoothScroll>
  );
}

export default App;
