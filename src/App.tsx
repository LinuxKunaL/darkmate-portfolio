import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";

import Home from "@pages/home";
import Navbar from "@components/layout/Navbar";
import Footer from "@components/layout/Footer";

function App() {
  return (
    <div className="container size-full">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route index Component={Home} />
          <Route path="service" />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
