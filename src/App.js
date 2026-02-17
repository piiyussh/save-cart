import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // Update localStorage when cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = () => {
    setCart([...cart, "product"]);
  };

  return (
    <>
      {/* NAVBAR */}
      <div className="navbar">
        <div className="logo">Shop</div>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><a href="#">Home</a></li>
          <li><a href="#">Products</a></li>
          <li><a href="#">Contact</a></li>
        </ul>

        <div className="right-section">
          <div className="cart">
            🛒
            <span className="cart-count">{cart.length}</span>
          </div>

          <div className="menu" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </div>
        </div>
      </div>

      {/* PRODUCT SECTION */}
<div className="container">
  <h2>Our Products</h2>

  <div className="product-grid">
    <div className="product">
      <h3>Cool Shoes</h3>
      <p>$49.99</p>
      <button onClick={addToCart}>Add to Cart</button>
    </div>

    <div className="product">
      <h3>Smart Watch</h3>
      <p>$99.99</p>
      <button onClick={addToCart}>Add to Cart</button>
    </div>

    <div className="product">
      <h3>Headphones</h3>
      <p>$79.99</p>
      <button onClick={addToCart}>Add to Cart</button>
    </div>

    <div className="product">
      <h3>Backpack</h3>
      <p>$39.99</p>
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  </div>
</div>

    </>
  );
}

export default App;
