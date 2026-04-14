import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />
      <h3 className="card-title">{product.title}</h3>
      <p className="card-price">${product.price}</p>

      <Link to={`/product/${product.id}`} className="btn-link">
        <button className="btn full-width">View</button>
      </Link>

      <button
        className="btn primary full-width"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
