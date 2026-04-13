import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import { removeItem, updateQuantity } from "./CartSlice";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

export default function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => Object.values(state.cart.items));
  const totalPlants = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce((total, item) => total + item.quantity * item.price, 0);

  return (
    <div className="page-shell">
      <Navbar />
      <main className="content-shell">
        <section className="section-heading">
          <p className="eyebrow">Shopping Cart</p>
          <h1>Your indoor plant picks, ready for checkout.</h1>
          <p>Total cart amount of plants: {totalPlants}</p>
          <div className="status-pill">Cart subtotal: {currencyFormatter.format(subtotal)}</div>
        </section>

        {cartItems.length === 0 ? (
          <section className="empty-cart">
            <h2>Your cart is empty.</h2>
            <p>Add a few plants from the catalog to start building your indoor collection.</p>
            <Link to="/plants" className="secondary-button">
              Continue Shopping
            </Link>
          </section>
        ) : (
          <section className="cart-layout">
            <div className="cart-list">
              {cartItems.map((item) => (
                <article key={item.id} className="cart-card">
                  <img src={item.image} alt={item.name} className="cart-image" />
                  <div className="cart-card-body">
                    <div className="cart-card-header">
                      <div>
                        <h2>{item.name}</h2>
                        <p>Unit price: {currencyFormatter.format(item.price)}</p>
                      </div>
                      <p className="line-total">
                        Total: {currencyFormatter.format(item.price * item.quantity)}
                      </p>
                    </div>
                    <div className="cart-controls">
                      <div className="quantity-controls">
                        <button
                          type="button"
                          className="icon-button"
                          onClick={() => dispatch(updateQuantity({ id: item.id, change: -1 }))}
                          aria-label={`Decrease quantity for ${item.name}`}
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          className="icon-button"
                          onClick={() => dispatch(updateQuantity({ id: item.id, change: 1 }))}
                          aria-label={`Increase quantity for ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => dispatch(removeItem(item.id))}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="summary-card">
              <h2>Order Summary</h2>
              <p>Total plants: {totalPlants}</p>
              <p>Subtotal: {currencyFormatter.format(subtotal)}</p>
              <button
                type="button"
                className="primary-button"
                onClick={() => window.alert("Checkout coming soon.")}
              >
                Checkout - Coming Soon
              </button>
              <Link to="/plants" className="secondary-button">
                Continue Shopping
              </Link>
            </aside>
          </section>
        )}
      </main>
    </div>
  );
}
