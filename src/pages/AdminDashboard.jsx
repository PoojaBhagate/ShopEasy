import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingCart,
  Home,
  LogOut
} from "lucide-react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2>ShopEasy</h2>
        <p className="admin-label">ADMIN PANEL</p>

        <Link to="/admin" className="admin-link active">
          <LayoutDashboard size={19} /> Dashboard
        </Link>

        <Link to="/admin/products" className="admin-link">
          <Package size={19} /> Products
        </Link>

        <Link to="/admin/categories" className="admin-link">
          <Tags size={19} /> Categories
        </Link>

        <Link to="/admin/orders" className="admin-link">
          <ShoppingCart size={19} /> Orders
        </Link>

        <Link to="/home" className="admin-link">
          <Home size={19} /> Visit Store
        </Link>

        <button onClick={handleLogout} className="admin-logout">
          <LogOut size={19} /> Logout
        </button>
      </aside>

      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome to ShopEasy Admin Panel</p>
          </div>
          <span className="admin-badge">Administrator</span>
        </div>

        <div className="admin-welcome">
          <h2>Welcome Back, Admin!</h2>
          <p>Manage your store, products, categories and orders.</p>
        </div>

        <div className="admin-cards">
          <div className="admin-card">
            <Package size={30} />
            <h3>Products</h3>
            <p>Manage Store Products</p>
            <Link to="/admin/products">Manage Products →</Link>
          </div>

          <div className="admin-card">
            <Tags size={30} />
            <h3>Categories</h3>
            <p>Manage Product Categories</p>
            <Link to="/admin/categories">Manage Categories →</Link>
          </div>

          <div className="admin-card">
            <ShoppingCart size={30} />
            <h3>Orders</h3>
            <p>View and Update Orders</p>
            <Link to="/admin/orders">Manage Orders →</Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;