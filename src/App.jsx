
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Inventory from "./components/Inventory.jsx";
import Sell from "./components/Sell.jsx";
import About from "./components/About.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import CarDetails from "./components/CarDetails.jsx";
import EMI from "./components/EMICalculator.jsx";
import EMICalculator from "./components/EMICalculator.jsx";

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section className="highlights">
          <div className="container highlight-grid">
            <div className="highlight">
              <h3>150-Point Inspection</h3>
              <p>Each car is checked by certified technicians before it reaches the lot.</p>
            </div>

            <div className="highlight">
              <h3>Flexible Financing</h3>
              <p>We work with several lenders to find a monthly plan that suits your budget.</p>
            </div>

            <div className="highlight">
              <h3>Warranty Included</h3>
              <p>Every vehicle comes with a 12-month powertrain warranty for your peace of mind.</p>
            </div>
          </div>
        </section>

        <Inventory />
        <EMICalculator />
        <Sell />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function CarDetailsPage() {
  return (
    <>
      <Header />
      <main>
        <CarDetails />
      </main>A
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/car/:id" element={<CarDetailsPage />} />
      <Route path="/emi" element={<EMI />} />
    </Routes>
  );
}
