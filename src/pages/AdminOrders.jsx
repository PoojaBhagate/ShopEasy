import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import "./AdminManagement.css";

const API = "http://localhost:5000/api/admin";

const statuses = [
  "Placed",
  "Confirmed",
  "Shipped",
  "Delivered",
  "Cancelled"
];

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");

  const headers = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`
  });

  const loadOrders = async () => {
    try {
      const response = await fetch(`${API}/orders`, {
        headers: headers()
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setOrders(data.orders || []);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`${API}/orders/${id}/status`, {
        method: "PUT",
        headers: headers(),
        body: JSON.stringify({ status })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setMessage(data.message);
      await loadOrders();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <AdminLayout title="Manage Orders">
      <section className="admin-panel">
        <h2>All Orders ({orders.length})</h2>

        {message && <p className="admin-message">{message}</p>}

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Phone</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Address</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.order_id}>
                  <td>#{order.order_id}</td>
                  <td>{order.shipping_name}</td>
                  <td>{order.shipping_phone}</td>
                  <td>₹{order.total_amount}</td>
                  <td>{order.payment_method}</td>
                  <td>{order.shipping_address}</td>
                  <td>
                    <select
                      className="admin-status-select"
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(order.order_id, e.target.value)
                      }
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}

              {orders.length === 0 && (
                <tr>
                  <td colSpan="7">No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </AdminLayout>
  );
}

export default AdminOrders;