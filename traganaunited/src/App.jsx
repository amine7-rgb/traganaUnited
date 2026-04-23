import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Events from './sections/Events';
import Services from './sections/Services';
import About from './sections/About';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import Testimonials from './sections/Testimonials';
import { ToastContainer } from 'react-toastify';
import ChatbotWidget from './components/ChatbotWidget';
import Partners from './sections/Partners';

import ProductDetails from './sections/ProductDetails';

import OurTeam from './sections/OurTeam';
import OfficeLocations from './sections/OfficeLocations';

function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <div className="main-container">
        <div data-aos="fade-up">
          <About />
        </div>

        <div data-aos="slide-up">
          <Events />
        </div>

        <div data-aos="fade-up">
          <Services />
        </div>
        {/* <div data-aos="fade-up">
          <OurTeam />
        </div> */}

        <div data-aos="fade-up" className="no-gap-bottom">
          <Testimonials />
        </div>

        <div data-aos="fade-up" className="no-gap-bottom">
          <Partners />
        </div>

        <div data-aos="fade-up">
          <Contact />
        </div>
        <div data-aos="fade-up">
          <OfficeLocations />
        </div>
      </div>

      <ChatbotWidget />
      <Footer />
    </>
  );
}

function App() {
  return (
    <>
      <ToastContainer position="top-right" newestOnTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/machine/:id" element={<ProductDetails />} />
      </Routes>
    </>
  );
}

export default App;
