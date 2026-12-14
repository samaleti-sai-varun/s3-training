import { Link } from "react-router-dom";

function NotFound(){
    return(<>
        <div className="not-found">
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <Link className="btn" to="/products">Go to Products</Link>
        </div>
    </>);
}

export default NotFound;