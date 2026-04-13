import { useDispatch, useSelector } from "react-redux";
import Navbar from "./Navbar";
import { addItem } from "./CartSlice";
import { plantCategories } from "./plantData";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = useSelector((state) =>
    Object.values(state.cart.items).reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <div className="page-shell">
      <Navbar />
      <main className="content-shell">
        <section className="section-heading">
          <p className="eyebrow">Shop The Collection</p>
          <h1>Bring home houseplants that look good and stay easy to care for.</h1>
          <p>
            Browse curated indoor plants across three categories. Every product card includes a
            thumbnail, plant name, price, and add-to-cart action.
          </p>
          <div className="status-pill">{cartCount} item(s) currently in cart</div>
        </section>

        {plantCategories.map((category) => (
          <section key={category.id} className="category-section">
            <div className="category-copy">
              <h2>{category.title}</h2>
              <p>{category.description}</p>
            </div>
            <div className="product-grid">
              {category.plants.map((plant) => {
                const isAdded = Boolean(cartItems[plant.id]);

                return (
                  <article key={plant.id} className="plant-card">
                    <img src={plant.image} alt={plant.name} className="plant-image" />
                    <div className="plant-card-body">
                      <h3>{plant.name}</h3>
                      <p className="price-label">{currencyFormatter.format(plant.price)}</p>
                      <button
                        type="button"
                        className="primary-button"
                        onClick={() => dispatch(addItem(plant))}
                        disabled={isAdded}
                      >
                        {isAdded ? "Added to Cart" : "Add to Cart"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
