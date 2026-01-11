import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const cart = useSelector(state => state.cart);
  const count = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <nav style={{ background: "green", padding: "10px" }}>
      <Link to="/" style={{ color: "white", marginRight: "10px" }}>Home</Link>
      <Link to="/plants" style={{ color: "white", marginRight: "10px" }}>Plants</Link>
      <Link to="/about" style={{ color: "white", marginRight: "10px" }}>About</Link>
      <Link to="/cart" style={{ color: "white" }}>
        Cart ({count})
      </Link>
    </nav>
  );
}
export default Navbar;