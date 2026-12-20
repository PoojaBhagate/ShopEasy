import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ShoppingBag,
  ArrowLeft,
  Package,
  Truck,
  MapPin,
  CreditCard
} from "lucide-react";
import "./OrderDetails.css";

function OrderDetails() {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/orders/${id}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch order.");
        }

        setOrder(data.order);
        setItems(data.items || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) return <div className="details-container">Loading order details...</div>;

  if (error) {
    return (
      <div className="details-container">
        <h2>{error}</h2>
        <Link to="/orders">Back to Orders</Link>
      </div>
    );
  }

  if (!order) return <div className="details-container">Order not found.</div>;

  return (
    <div className="details-container">

      <header className="details-header">
        <ShoppingBag size={30} />
        <h1>ShopEasy</h1>
      </header>

      <div className="details-card">

        <div className="details-title">
          <Package size={28} />
          <h2>Order Details</h2>
        </div>

        <div className="details-success">
          Order #{order.order_id}
        </div>

        <div className="details-info">
          <p><strong>Order Date:</strong> {order.created_at}</p>
          <p><strong>Order Status:</strong>
            <span className="details-status"> {order.status}</span>
          </p>
          <p><strong>Payment Method:</strong> {order.payment_method}</p>
        </div>

        <h3 className="details-section-title">Ordered Products</h3>

        {items.map((item, index) => (
          <div className="details-product" key={index}>
            <div>
              <h3>{item.product_name}</h3>
              <p>Quantity: {item.quantity}</p>
              <p>Price: ₹{Number(item.unit_price).toLocaleString("en-IN")}</p>
            </div>

            <strong>
              ₹{(Number(item.quantity) * Number(item.unit_price)).toLocaleString("en-IN")}
            </strong>
          </div>
        ))}

        <div className="details-total">
          <span>Total Amount</span>
          <strong>₹{Number(order.total_amount).toLocaleString("en-IN")}</strong>
        </div>

        <div className="details-delivery">
          <h3><Truck size={20} /> Delivery Information</h3>
          <p><strong>Name:</strong> {order.shipping_name}</p>
          <p><strong>Mobile:</strong> {order.shipping_phone}</p>
          <p><MapPin size={16} /> {order.shipping_address}</p>
          <p><CreditCard size={16} /> Cash on Delivery</p>
        </div>

        <Link to="/orders" className="details-back">
          <ArrowLeft size={17} /> Back to My Orders
        </Link>

      </div>
    </div>
  );
}

export default OrderDetails;