import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: "",
    mobile: "",
    address: "",
    city: "",
    pincode: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user") || "null");
    const userId = user?.id || user?.user_id;

    if (!userId) {
      setMessage("Please login again.");
      return;
    }

    const fullAddress =
      `${customer.address}, ${customer.city} - ${customer.pincode}`;

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        "http://localhost:5000/api/orders/place",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            user_id: userId,
            shipping_name: customer.name,
            shipping_phone: customer.mobile,
            shipping_address: fullAddress
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to place order.");
      }

      alert(
        `Order placed successfully!\nOrder ID: ${data.order_id}\nTotal: ₹${data.total_amount}`
      );

      navigate("/home");

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-container">

      <div className="checkout-header">
        <ShoppingBag size={32} color="#3B82C4" />
        <h1>ShopEasy</h1>
      </div>

      <div className="checkout-card">

        <h2>Checkout</h2>
        <p>Enter your delivery details</p>

        {message && <p className="checkout-message">{message}</p>}

        <form onSubmit={handleSubmit}>

          <label>Customer Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={customer.name}
            onChange={handleChange}
            required
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            name="mobile"
            placeholder="Enter 10 digit mobile number"
            pattern="[0-9]{10}"
            maxLength="10"
            value={customer.mobile}
            onChange={handleChange}
            required
          />

          <label>Delivery Address</label>
          <textarea
            name="address"
            placeholder="Enter your full address"
            value={customer.address}
            onChange={handleChange}
            required
          />

          <label>City</label>
          <input
            type="text"
            name="city"
            placeholder="Enter your city"
            value={customer.city}
            onChange={handleChange}
            required
          />

          <label>Pincode</label>
          <input
            type="text"
            name="pincode"
            placeholder="Enter 6 digit pincode"
            pattern="[0-9]{6}"
            maxLength="6"
            value={customer.pincode}
            onChange={handleChange}
            required
          />

          <label>Payment Method</label>
          <input
            type="text"
            value="Cash on Delivery"
            readOnly
          />

          <button
            type="submit"
            className="place-order-btn"
            disabled={loading}
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>

        </form>

        <Link to="/home" className="back-home">
          <ArrowLeft size={17} />
          Back to Shopping
        </Link>

      </div>
    </div>
  );
}

export default Checkout;