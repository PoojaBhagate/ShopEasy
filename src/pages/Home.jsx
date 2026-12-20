import { useState, useEffect, useCallback } from "react";
import {
  ShoppingBag,
  Search,
  User,
  Menu,
  Package,
  LogOut,
  ChevronDown,
  Home as HomeIcon
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartMessage, setCartMessage] = useState("");

  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Logged-in User
  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const userId = user?.id || user?.user_id;

  const categories = [
    { id: 1, name: "Women Fashion" },
    { id: 2, name: "Men Fashion" },
    { id: 3, name: "Accessories" }
  ];

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams();

        if (search.trim()) {
          params.append("search", search.trim());
        }

        if (selectedCategory) {
          params.append("category", selectedCategory);
        }

        const response = await fetch(
          `http://localhost:5000/api/products?${params.toString()}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch products.");
        }

        setProducts(
          Array.isArray(data) ? data : data.products || []
        );

      } catch (err) {
        setError(err.message || "Unable to connect to server.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search, selectedCategory]);

  // Fetch Cart
  const loadCart = useCallback(async () => {
    if (!userId) {
      setCartItems([]);
      setCartTotal(0);
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/cart/${userId}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch cart.");
      }

      setCartItems(data.items || []);
      setCartTotal(Number(data.total) || 0);

    } catch (err) {
      setCartMessage(err.message || "Unable to load cart.");
    }
  }, [userId]);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  // Cart Count
  const cartCount = cartItems.reduce(
    (total, item) => total + Number(item.quantity),
    0
  );

  // Add to Cart
  const addToCart = async (product) => {
    setCartMessage("");

    if (!userId) {
      alert("Please login before adding products to cart.");
      navigate("/login");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/cart/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            user_id: userId,
            product_id: product.id,
            quantity: 1
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add product.");
      }

      setCartMessage(data.message);
      await loadCart();

    } catch (err) {
      setCartMessage(err.message || "Unable to connect to server.");
    }
  };

  // Update Quantity
  const updateQuantity = async (productId, quantity) => {
    setCartMessage("");

    if (quantity < 1) {
      await removeFromCart(productId);
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/cart/update",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            user_id: userId,
            product_id: productId,
            quantity: Number(quantity)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update quantity.");
      }

      setCartMessage(data.message);
      await loadCart();

    } catch (err) {
      setCartMessage(err.message || "Quantity update failed.");
    }
  };

  // Remove from Cart
  const removeFromCart = async (productId) => {
    setCartMessage("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/cart/remove",
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            user_id: userId,
            product_id: productId
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to remove product.");
      }

      setCartMessage(data.message);
      await loadCart();

    } catch (err) {
      setCartMessage(err.message || "Remove failed.");
    }
  };

  // Open Cart
  const openCart = () => {
    document.getElementById("shopping-cart")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Close Menus
  const closeMenus = () => {
    setProfileOpen(false);
    setMenuOpen(false);
  };

  return (
    <div className="home-container">

      {/* Navbar */}
      <nav className="navbar">

        {/* Logo */}
        <div className="home-logo">
          <ShoppingBag size={30} color="#3B82C4" />
          <h2>ShopEasy</h2>
        </div>

        {/* Search */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Search size={20} color="#3B82C4" />
        </div>

        {/* Navigation Icons */}
        <div className="nav-icons">

          {/* Profile Dropdown */}
          <div className="profile-dropdown">

            <button
              type="button"
              className="profile-btn"
              onClick={() => {
                setProfileOpen(!profileOpen);
                setMenuOpen(false);
              }}
              title="My Account"
            >
              <User size={24} />
              <ChevronDown size={16} />
            </button>

            {profileOpen && (
              <div className="profile-menu">

                <div className="profile-info">
                  <strong>{user?.name || "Customer"}</strong>
                  <small>{user?.email || ""}</small>
                </div>

                <div className="profile-divider"></div>

                <button
                  type="button"
                  onClick={() => {
                    closeMenus();
                    navigate("/orders");
                  }}
                >
                  <Package size={18} />
                  My Orders
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                >
                  <LogOut size={18} />
                  Logout
                </button>

              </div>
            )}

          </div>

          {/* Shopping Cart */}
          <button
            type="button"
            className="cart-icon"
            onClick={openCart}
            title="Shopping Cart"
          >
            <ShoppingBag size={24} />
            <span>{cartCount}</span>
          </button>

          {/* Three Dot Menu */}
          <div className="more-menu">

            <button
              type="button"
              className="more-menu-btn"
              onClick={() => {
                setMenuOpen(!menuOpen);
                setProfileOpen(false);
              }}
              title="More Options"
            >
              <Menu size={24} />
            </button>

            {menuOpen && (
              <div className="more-menu-list">

                <button
                  type="button"
                  onClick={() => {
                    closeMenus();
                    navigate("/home");
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth"
                    });
                  }}
                >
                  <HomeIcon size={18} />
                  Home
                </button>

                <button
                  type="button"
                  onClick={() => {
                    closeMenus();
                    navigate("/orders");
                  }}
                >
                  <Package size={18} />
                  My Orders
                </button>

                <button
                  type="button"
                  onClick={() => {
                    closeMenus();
                    openCart();
                  }}
                >
                  <ShoppingBag size={18} />
                  Shopping Cart
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                >
                  <LogOut size={18} />
                  Logout
                </button>

              </div>
            )}

          </div>

        </div>

      </nav>

      {/* Hero Section */}
      <section className="hero-section">

        <h1
          style={{
            color: "#173B67",
            fontSize: "38px",
            fontWeight: "800"
          }}
        >
          Welcome to ShopEasy!
        </h1>

        <p>
          Discover your favourite products at amazing prices.
        </p>

        <button
          onClick={() =>
            document.getElementById("products")?.scrollIntoView({
              behavior: "smooth"
            })
          }
        >
          Shop Now
        </button>

      </section>

      {/* Categories */}
      <h2 className="section-title">
        Shop by Category
      </h2>

      <div className="category-section">

        <button
          className={`category-card ${
            selectedCategory === "" ? "active" : ""
          }`}
          onClick={() => setSelectedCategory("")}
        >
          All Products
        </button>

        {categories.map((category) => (
          <button
            className={`category-card ${
              selectedCategory === String(category.id)
                ? "active"
                : ""
            }`}
            key={category.id}
            onClick={() =>
              setSelectedCategory(String(category.id))
            }
          >
            {category.name}
          </button>
        ))}

      </div>

      {/* Featured Products */}
      <h2 className="section-title" id="products">
        Featured Products
      </h2>

      <div className="product-section">

        {loading ? (
          <p>Loading products...</p>
        ) : error ? (
          <p>{error}</p>
        ) : products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          products.map((product) => (
            <div className="product-card" key={product.id}>

              <img
                src={
                  product.image_url ||
                  `https://placehold.co/300x220/EAF3FC/3B82C4?text=${encodeURIComponent(
                    product.name
                  )}`
                }
                alt={product.name}
              />

              <h3>{product.name}</h3>

              <p>
                ₹{Number(product.price).toLocaleString("en-IN")}
              </p>

              <button
                onClick={() => addToCart(product)}
                disabled={Number(product.stock) <= 0}
              >
                {Number(product.stock) <= 0
                  ? "Out of Stock"
                  : "Add to Cart"}
              </button>

            </div>
          ))
        )}

      </div>

      {/* Shopping Cart */}
      <div className="cart-section" id="shopping-cart">

        <h2 className="section-title">
          <ShoppingBag size={25} />
          {" "}Shopping Cart
        </h2>

        {cartMessage && (
          <p style={{ textAlign: "center", color: "#173B67" }}>
            {cartMessage}
          </p>
        )}

        <div className="cart-list">

          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>

              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>

                  <span>{item.name}</span>

                  <span>
                    ₹{Number(item.price).toLocaleString("en-IN")}
                  </span>

                  <div className="quantity-controls">

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product_id,
                          Number(item.quantity) - 1
                        )
                      }
                    >
                      -
                    </button>

                    <span>Qty: {item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product_id,
                          Number(item.quantity) + 1
                        )
                      }
                    >
                      +
                    </button>

                  </div>

                  <span>
                    Total: ₹
                    {(
                      Number(item.price) * Number(item.quantity)
                    ).toLocaleString("en-IN")}
                  </span>

                  <button
                    onClick={() => removeFromCart(item.product_id)}
                  >
                    Remove
                  </button>

                </div>
              ))}

              <h3 className="grand-total">
                Grand Total: ₹
                {cartTotal.toLocaleString("en-IN")}
              </h3>

              <button
                type="button"
                className="checkout-btn"
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
              </button>

            </>
          )}

        </div>

      </div>

    </div>
  );
}

export default Home;