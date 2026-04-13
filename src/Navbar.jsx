import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function getCartCount(items) {
  return Object.values(items).reduce((total, item) => total + item.quantity, 0);
}

export default function Navbar() {
  const cartCount = useSelector((state) => getCartCount(state.cart.items));

  return (
    <header className="site-nav">
      <NavLink to="/" className="brand-link">
        Paradise Nursery
      </NavLink>
      <nav className="nav-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Home
        </NavLink>
        <NavLink
          to="/plants"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Plants
        </NavLink>
        <NavLink to="/cart" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Cart
          <span className="cart-badge">{cartCount}</span>
        </NavLink>
      </nav>
    </header>
  );
}
