import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingCart,
  Home,
  LogOut
} from "lucide-react";
import "./AdminManagement.css";

function AdminLayout({ title, children }) {
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const active = (path) =>
    location.pathname === path ? "admin-link active" : "admin-link";

  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2>ShopEasy</h2>
        <p className="admin-label">ADMIN PANEL</p>

        <Link to="/admin" className={active("/admin")}>
          <LayoutDashboard size={19} /> Dashboard
        </Link>

        <Link to="/admin/products" className={active("/admin/products")}>
          <Package size={19} /> Products
        </Link>

        <Link to="/admin/categories" className={active("/admin/categories")}>
          <Tags size={19} /> Categories
        </Link>

        <Link to="/admin/orders" className={active("/admin/orders")}>
          <ShoppingCart size={19} /> Orders
        </Link>

        <Link to="/home" className="admin-link">
          <Home size={19} /> Visit Store
        </Link>

        <button className="admin-logout" onClick={logout}>
          <LogOut size={19} /> Logout
        </button>
      </aside>

      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1>{title}</h1>
            <p>ShopEasy Administration</p>
          </div>
          <span className="admin-badge">Administrator</span>
        </div>

        {children}
      </main>
    </div>
  );
}

export default AdminLayout;