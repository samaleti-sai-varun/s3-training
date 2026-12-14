import {useParams,Link} from "react-router-dom"
import products from "../data/product"

function ProductDetails(){
    const {id}=useParams();
    
    const product= products.find((p)=> p.id==Number(id));

    if(!product)
    {
        return(
            <div className="details-card">
                <h2>Product Not Found</h2>
                <Link className="btn" to="/products">Back to Products</Link>
            </div>
        );
    }


    return(<>
        <div className="details-card">

  <div className="detail-image">
    <img src={product.image} alt={product.name} />
  </div>

  <div className="detail-content">
    <h1>{product.name}</h1>

    <p>Price: ₹{product.price}</p>

    <p>Category: {product.category}</p>

    <p>{product.description}</p>

    <Link className="btn" to="/products">
      Back to Products
    </Link>
  </div>

</div>
    </>);
}

export default ProductDetails;