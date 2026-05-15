import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="hero">
      <h1>Luxury Fashion</h1>

      <p>Discover Premium Style Collections</p>

      <Link to="/shop">
        <button>Shop Now</button>
      </Link>
    </div>
  );
}

export default Home;