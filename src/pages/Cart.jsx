import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="page">
        <h1>Cart Page</h1>

        {cart.map((item) => (
        <div key={item.id} style={{ marginBottom: "20px" }}>
            <h3>{item.title}</h3>

            <p>Quantity: {item.quantity}</p>

            <p>Price: ${item.price}</p>

            <button onClick={() => removeFromCart(item.id)}>
            Remove
            </button>
        </div>
        ))}

        <h2>Total: ${total}</h2>

        <br />

        <Link to="/checkout">
        <button>Go To Checkout</button>
        </Link>
    </div>
    );
}

export default Cart;