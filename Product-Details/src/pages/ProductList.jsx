import { Link } from "react-router-dom";
import products from "../data/product";

function ProductList() {
  return (
    <>
      <div className="hero">
        <h1>Discover Amazing Products</h1>
        <p>Browse our curated collection of premium items.</p>
      </div>
      <div className="container">
        <h1>Product Catalog</h1>

        <div className="product-container">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <h2>{product.name}</h2>

              <p>Price: ₹{product.price}</p>

              <p>Category: {product.category}</p>

              <Link className="btn" to={`/products/${product.id}`}>
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default ProductList;
