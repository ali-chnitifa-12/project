import { Link, Navigate, Route, Routes } from "react-router-dom";
import AboutUs from "./AboutUs";
import ProductList from "./ProductList";
import CartItem from "./CartItem";

function LandingPage() {
  return (
    <main className="landing-page">
      <section className="hero-panel">
        <p className="eyebrow">Paradise Nursery</p>
        <h1>Paradise Nursery Shopping Application</h1>
        <p className="hero-copy">
          Discover thoughtfully chosen houseplants for living rooms, workspaces, and every bright
          corner in between.
        </p>
        <div className="hero-actions">
          <Link to="/plants" className="primary-button">
            Get Started
          </Link>
          <a href="#about" className="secondary-button">
            Learn More
          </a>
        </div>
      </section>
      <section id="about" className="landing-content">
        <AboutUs />
      </section>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/plants" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
