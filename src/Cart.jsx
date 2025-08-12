export default function Cart({ cart, increaseQty, decreaseQty }) {
  return (
    <section className="cart">
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul className="toCart">
          {cart.map((item) => (
            <li key={item.id}>
              {item.image} {item.name} — Qty: {item.quantity}
              <button onClick={() => decreaseQty(item.id)}>-</button>
              <button onClick={() => increaseQty(item.id)}>+</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
