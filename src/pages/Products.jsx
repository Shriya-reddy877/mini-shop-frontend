
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useState,useEffect } from "react";
export default function Products({ cart, setCart }) {
  const[products,setProducts]=useState([]);
  const[search,setSearch]=useState("");
  const[selectedproduct,setSelectedproduct]=useState(null);
  const[category,setCategory]=useState("all");
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() => toast.error("Error loading products"));
  }, []);
  const saveToBackend = async (product) => {
    try {
      const response = await fetch("http://127.0.0.1:8000/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: product.title,
          price: product.price,
          category: product.category,
          image: product.image,
        }),
      });
  
      const data = await response.json();
      alert("✅ Saved to backend successfully!");
      console.log("Backend Response:", data);
    } catch (error) {
      console.error("Error saving product:", error);
      alert("❌ Something went wrong!");
    }
  };
  

  const filteredProducts = products.filter((p) =>{
    const matchessearch=p.title.toLowerCase().includes(search.toLowerCase());
    const matchescategory=category==="all"||p.category===category;
    return matchessearch && matchescategory;
  });
  const addToCart = (product) => {
    const existing = cart.find((c) => c.id === product.id);
    if (existing) {
    const updated = cart.map((c) =>
      c.id === product.id ? { ...c, quantity: c.quantity + 1 } : c
    );
    setCart(updated);
    toast.info(`Increased quantity of ${product.title}`);
  } else {
    setCart([...cart, { ...product, quantity: 1 }]);
    toast.success(`${product.title} added to cart`);
  }

  };

  const removeFromCart = (id) => {
     const existing = cart.find((c) => c.id === id);
  if (existing.quantity > 1) {
    setCart(
      cart.map((c) =>
        c.id === id ? { ...c, quantity: c.quantity - 1 } : c
      )
    );
    toast.warn(`Reduced quantity of ${existing.title}`);
  } else {
    setCart(cart.filter((c) => c.id !== id));
    toast.error(`${existing.title} removed from cart`);
  }
  };

  const total = cart.reduce((s, i) => s + i.price *i.quantity, 0);

  return (
    <div className="container">
      <div className="top-info">
        <h2>Products</h2>
        <div>Items: {cart.length} • Total: ₹{total.toFixed(2)}</div>
    </div>
    <div style={{ marginTop: 12 }}>
  <input
    className="search"
    placeholder="Search products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <select
    style={{ marginLeft: 10, padding: "6px" }}
    value={category}
    onChange={(e) => setCategory(e.target.value)}
  >
    <option value="all">All Categories</option>
    <option value="men's clothing">Men's Clothing</option>
    <option value="women's clothing">Women's Clothing</option>
    <option value="electronics">Electronics</option>
    <option value="jewelery">Jewelery</option>
  </select>
</div>
    
      <div className="products" style={{ marginTop: 18 }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.image} alt={p.title} />
            <h3>{p.title.slice(0, 25)}...</h3>
            <p>₹{p.price}</p>
            {cart.find((c) => c.id === p.id) ? (
              <button onClick={() => removeFromCart(p.id)}>Remove</button>
            ) : (
              <button onClick={() => addToCart(p)}>Add to Cart</button>
            )}
                <button onClick={() => setSelectedproduct(p)}>View Details</button>
                <button onClick={() => saveToBackend(p)}>Save to Backend</button>

          </div>
        ))
    ):(
        <p>No products found</p>
    )}
    </div>
    {selectedproduct && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            backgroundColor: "#f9f9f9",
          }}
        >
          <h3>{selectedproduct.title}</h3>
          <img
            src={selectedproduct.image}
            alt={selectedproduct.title}
            style={{ width: "150px", height: "150px", objectFit: "contain" }}
          />
          <p><b>Price:</b> ₹{selectedproduct.price}</p>
          <p><b>Description:</b> {selectedproduct.description}</p>
          <p>Quantity:{selectedproduct.quantity}</p>
          <button onClick={() => setSelectedproduct(null)}>Close</button>
        </div>
      )}
      <ToastContainer position="top-center" autoClose={1200} />
    </div>
  );
}
