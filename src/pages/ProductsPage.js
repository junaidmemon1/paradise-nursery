import React from "react";
import { Link, useNavigate } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import "./ProductsPage.css";

function ProductsPage() {
  const { cartItems, addToCart } = useCart(); // shared cart
  const [filter, setFilter] = React.useState("All");
  const navigate = useNavigate();

  const filteredProducts =
    filter === "All"
      ? products
      : products.filter((p) => p.category.includes(filter));

  return (
    <div
      className="products-page"
      style={{
        backgroundImage: "url('/images/productpagebg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      <div className="bg-overlay" />

      {/* Header */}
      <header className="header">
        <Link to="/" className="logo">
          🌿 Paradise Nursery
        </Link>

        {/* clickable cart icon (always navigates to /cart) */}
        <div
          className="cart-icon"
          onClick={() => navigate("/cart")}
          style={{ cursor: "pointer" }}
          aria-label="View cart"
        >
          🛒{" "}
          <span className="cart-count" style={{ marginLeft: 6 }}>
            {cartItems.length}
          </span>
        </div>
      </header>

      <h2 className="section-title">Our Beautiful Collection</h2>

      {/* Filter Buttons */}
      <div className="filter-buttons">
        {["All", "Aromatic", "Air Purifying"].map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat} Plants
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {filteredProducts.map((p) => (
          <div className="product-card" key={p.id}>
            <div className="image-container">
              <img src={p.image} alt={p.name} className="product-img" />
            </div>

            <h3>{p.name}</h3>
            <p className="category">{p.category.join(", ")}</p>
            <p className="price">₹{p.price}</p>
            <p className="desc">{p.description}</p>

            <button
              className={`add-btn ${
                cartItems.find((item) => item.id === p.id) ? "added" : ""
              }`}
              onClick={() => addToCart(p)}
              disabled={!!cartItems.find((item) => item.id === p.id)}
            >
              {cartItems.find((item) => item.id === p.id)
                ? "Added to Cart"
                : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;
