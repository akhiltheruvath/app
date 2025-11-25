import React from 'react';
import { Link } from "react-router-dom";
import { useSelector } from 'react-redux';
// import Button from 'react-bootstrap/Button';
// import Form from 'react-bootstrap/Form';

function Header() {

   const cart = useSelector(state => state.cart || state.productReducer?.cart || []);
  
 
  const cartCount = cart.reduce((sum, item) => {
    const count = item.quantity ?? 1;
    return sum + count; },0);



  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow py-3">
      <div className="container">
        
        <Link className="navbar-brand fw-bold fs-3" to="/home">
           ShopZone
        </Link>


         {/* <Form style={{width:"500px"}} className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form> */}

        
        <button className="navbar-toggler" type="button" 
          data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link text-light fs-5 mx-2" to="/home">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-light fs-5 mx-2" to="/products">
                Products
              </Link>
            </li>

              <li className="nav-item">
                        <Link className="nav-link text-light fs-5 mx-2" to="/cart">
                            Cart 🛒{cartCount} 
                        </Link>  </li>

            <li className="nav-item">
              <Link className="nav-link text-light fs-5 mx-2" to="/">
                Login
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
