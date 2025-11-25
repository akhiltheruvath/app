
import './App.css';
import ProductDetails from './components/productDetails';
import ProductList from './components/productList';
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Cart from "../src/components/cart"
import Header from './components/Header';
import Home from "../src/components/Home"
import LogInPage from './components/LogIn';
import Footer from "./components/Footer"




function App() {
  return (
    <div>

 <BrowserRouter>
 <Header/>

 <Routes>
  <Route path='/'element={<LogInPage/>}></Route>
   <Route path="home" element={<Home/>}></Route>
  <Route path="products" element ={ <ProductList/> }></Route>
  <Route path="/products/:id" element ={ <ProductDetails/> }></Route>
  <Route path="cart" element={<Cart/>} ></Route>

 </Routes>

   <Footer/>
 </BrowserRouter>
      
     
    </div>
  );
}

export default App;
