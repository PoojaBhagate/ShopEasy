import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import "./AdminManagement.css";

const API = "http://localhost:5000/api/admin";

function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const headers = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`
  });

  const loadCategories = async () => {
    try {
      const response = await fetch(`${API}/categories`, {
        headers: headers()
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setCategories(data.categories || []);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const saveCategory = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        editingId ? `${API}/categories/${editingId}` : `${API}/categories`,
        {
          method: editingId ? "PUT" : "POST",
          headers: headers(),
          body: JSON.stringify({ name })
        }
      );

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setMessage(data.message);
      setName("");
      setEditingId(null);
      await loadCategories();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const deleteCategory = async (id) => {
    if (!window.confirm("Delete this category?")) return;

    try {
      const response = await fetch(`${API}/categories/${id}`, {
        method: "DELETE",
        headers: headers()
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setMessage(data.message);
      await loadCategories();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <AdminLayout title="Manage Categories">
      <section className="admin-panel">
        <h2>{editingId ? "Edit Category" : "Add Category"}</h2>

        <form className="admin-form" onSubmit={saveCategory}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter category name"
            required
          />

          <div className="admin-form-actions">
            <button className="admin-primary-btn" type="submit">
              {editingId ? "Update Category" : "Add Category"}
            </button>

            {editingId && (
              <button
                type="button"
                className="admin-secondary-btn"
                onClick={() => {
                  setEditingId(null);
                  setName("");
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {message && <p className="admin-message">{message}</p>}
      </section>

      <section className="admin-panel">
        <h2>Category List ({categories.length})</h2>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Category Name</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {categories.map((category) => (
                <tr key={category.id}>
                  <td>{category.id}</td>
                  <td>{category.name}</td>
                  <td>
                    <button
                      className="admin-edit-btn"
                      onClick={() => {
                        setEditingId(category.id);
                        setName(category.name);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="admin-delete-btn"
                      onClick={() => deleteCategory(category.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {categories.length === 0 && (
                <tr>
                  <td colSpan="3">No categories found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </AdminLayout>
  );
}

export default AdminCategories;