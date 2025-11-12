
import { useEffect, useState } from "react";
 import "./MyProducts.css";
export default function MyProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: "", price: "", category: "", image: "" });
  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    fetch("https://mini-shop-backend-6jag.onrender.com")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);
  const addProduct = () => {
    fetch("https://mini-shop-backend-6jag.onrender.com", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((data) => {
        setProducts([...products, data.product]);
        setForm({ title: "", price: "", category: "", image: "" });
      });
  };

  const deleteProduct = (id) => {
    fetch(`https://mini-shop-backend-6jag.onrender.com/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setProducts(products.filter((p) => p.id !== id));
      });
  };
  const startEdit = (p) => {
    setEditProduct(p);
    setForm(p);
  };
  const saveEdit = () => {
    fetch(`https://mini-shop-backend-6jag.onrender.com/${editProduct.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((data) => {
        setProducts(
          products.map((p) => (p.id === editProduct.id ? data.product : p))
        );
        setEditProduct(null);
        setForm({ title: "", price: "", category: "", image: "" });
      });
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div className="container">
      <h2>🛒 My Products (Connected to FastAPI)</h2>
      <div className="form">
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          type="text"
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <input
          type="text"
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />

        {editProduct ? (
          <button onClick={saveEdit}>💾 Save Changes</button>
        ) : (
          <button onClick={addProduct}>➕ Add Product</button>
        )}
      </div>
      {products.length === 0 ? (
        <p>No products found in backend.</p>
      ) : (
        <div className="products">
          {products.map((p) => (
            <div key={p.id} className="card">
              <img src={p.image} alt={p.title} className="product-image"
 />
              <h3>{p.title}</h3>
              <p>₹{p.price}</p>
              <p><i>{p.category}</i></p>
              <button onClick={() => startEdit(p)}>✏️ Edit</button>
              <button onClick={() => deleteProduct(p.id)}>❌ Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
