import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const totalItems = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">SHOPEASE</Link>
      <div className="navbar-menu">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/" className="cart-link">Cart ({totalItems})</Link>
      </div>
    </nav>
  );
};

export default Navbar;
