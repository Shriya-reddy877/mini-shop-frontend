
export default function Cart({ cart, setCart }) {
  const increase = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrease = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const remove = (id) => {
    setCart(cart.filter((c) => c.id !== id));
  };

  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <div className="container">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty — go add something!</p>
      ) : (
        <>
          <div style={{ display: "grid", gap: 12 }}>
            {cart.map((item) => (
              <div
                key={item.id}
                className="card"
                style={{ display: "flex", gap: 12, alignItems: "center" }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: 120, height: 80, objectFit: "cover" }}
                />
                <div style={{ flex: 1, textAlign: "left" }}>
                  <h3 style={{ margin: 0 }}>{item.title}</h3>
                  <p style={{ margin: "6px 0" }}>₹{item.price}</p>
                  <div>
                    <button onClick={() => decrease(item.id)}>-</button>
                    <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                    <button onClick={() => increase(item.id)}>+</button>
                  </div>
                </div>
                <p>Subtotal: ₹{(item.price * item.quantity).toFixed(2)}</p>
                <button onClick={() => remove(item.id)}>Remove</button>
              </div>
            ))}
          </div>
          <h3 style={{ marginTop: 16 }}>Total: ₹{total.toFixed(2)}</h3>
        </>
      )}
    </div>
  );
}
