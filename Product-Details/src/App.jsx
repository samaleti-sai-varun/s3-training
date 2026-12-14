import { Routes,Route, Navigate } from "react-router-dom";

import ProductDetails from "./pages/ProductDetails";
import ProductList from "./pages/ProductList";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";

function App(){
  return(<>
    <Navbar />
    <Routes>
      <Route path="/" element={<Navigate to="/products"/>} />      
      <Route path="/products" element={<ProductList />} />      
      <Route path="/products/:id" element={<ProductDetails />} />      
      <Route path="*" element={<NotFound />} />      

    </Routes>
  </>)
}

export default App;