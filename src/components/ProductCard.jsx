import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.thumbnail} />

      <div className="card-content">
        <h3>{product.title}</h3>

        <p>${product.price}</p>

        <Link className="btn" to={`/product/${product.id}`}>
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;