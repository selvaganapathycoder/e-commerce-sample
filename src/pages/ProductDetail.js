import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then(setProduct);
  }, [id]);

  if (!product) return <div className="center-screen">Loading...</div>;

  return (
    <div className="container">
      <button className="btn" onClick={() => navigate(-1)}>Back</button>
      
      <div className="detail-wrapper" style={{ marginTop: '20px' }}>
        <div className="detail-image-section">
          <img src={product.thumbnail} alt={product.title} />
        </div>
        
        <div className="detail-info-section">
          <h2 className="detail-title">{product.title}</h2>
          <p className="detail-price">${product.price}</p>
          <p className="detail-description">{product.description}</p>
          <button
            className="btn primary"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
