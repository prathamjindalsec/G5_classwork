import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Layout } from "./Components/Layout";
import { Product } from "./pages/Product";
import { Product1 } from "./pages/Product1";
import { Product2 } from "./pages/Product2";
import { Product3 } from "./pages/Product3";
import { P404 } from "./pages/P404";
import { Products } from "./Products";

export function App() {
  return (
    <BrowserRouter>
      <Layout />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Product />}>
          <Route index element={<Product1 />} />
          <Route path="product2" element={<Product2 />} />
          <Route path="product3" element={<Product3 />} />
        </Route>
        
        <Route path="/login" element={<h2>Login</h2>}/>

        <Route path="*" element={<P404 />} />
      </Routes>
    </BrowserRouter>
  );
}