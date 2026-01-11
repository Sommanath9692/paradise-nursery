import { useSelector, useDispatch } from "react-redux";
import { increaseQty, decreaseQty } from "../redux/CartSlice";

function CartItem() {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Shopping Cart</h2>

      {cart.map(item => (
        <div key={item.id}>
          <p>{item.name}</p>
          <p>Unit Price: ₹{item.price}</p>
          <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
          {item.quantity}
          <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
          <p>Total: ₹{item.price * item.quantity}</p>
        </div>
      ))}

      <h3>Cart Total Amount: ₹{totalAmount}</h3>
    </div>
  );
}
export default CartItem;