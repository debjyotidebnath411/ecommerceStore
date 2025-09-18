import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#222", color: "white" }}>
      <h2>E-Store</h2>
      <ul style={{ display: "flex", gap: "20px", listStyle: "none" }}>
        <li><Link to="/" style={{ color: "white" }}>Home</Link></li>
        <li><Link to="/products" style={{ color: "white" }}>Products</Link></li>
        <li><Link to="/cart" style={{ color: "white" }}>Cart</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
