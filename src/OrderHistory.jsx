import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowLeft, Package } from "lucide-react";
import "./OrderHistory.css";

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const userId = user?.id || user?.user_id;

  useEffect(() => {
    const fetchOrders = async () => {
      if (!userId) {
        setError("Please login to view your orders.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:5000/api/orders/user/${userId}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch orders.");
        }

        setOrders(data.orders || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userId]);

  return (
    <div className="orders-container">

      <header className="orders-header">
        <ShoppingBag size={30} color="#3B82C4" />
        <h1>ShopEasy</h1>
      </header>

      <div className="orders-card">

        <h2>
          <Package size={25} />
          My Orders
        </h2>

        <p className="orders-subtitle">
          View your shopping orders
        </p>

        {loading ? (
          <p>Loading orders...</p>
        ) : error ? (
          <p className="orders-error">{error}</p>
        ) : orders.length === 0 ? (
          <p className="empty-orders">
            You have no orders yet.
          </p>
        ) : (

          <div className="orders-list">

            {orders.map((order) => (

              <div className="order-item" key={order.order_id}>

                <h3>Order #{order.order_id}</h3>

                <p>
                  <strong>Order Date:</strong>{" "}
                  {new Date(order.created_at).toLocaleString("en-IN")}
                </p>

                <p>
                  <strong>Total Amount:</strong>{" "}
                  ₹{Number(order.total_amount).toLocaleString("en-IN")}
                </p>

                <p>
                  <strong>Payment:</strong>{" "}
                  {order.payment_method}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span className="order-status">
                    {order.status}
                  </span>
                </p>

                <p>
                  <strong>Delivery Name:</strong>{" "}
                  {order.shipping_name}
                </p>

                <p>
                  <strong>Address:</strong>{" "}
                  {order.shipping_address}
                </p>

                <Link
                  to={`/orders/${order.order_id}`}
                  className="order-details-link"
                >
                  View Order Details
                </Link>

              </div>

            ))}

          </div>
        )}

        <Link to="/home" className="orders-back">
          <ArrowLeft size={17} />
          Back to Shopping
        </Link>

      </div>
    </div>
  );
}

export default OrderHistory;