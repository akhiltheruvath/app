import { useEffect } from "react";
import {useDispatch,useSelector} from "react-redux"
import { setProducts } from "../redux/action";
import { addToCart } from "../redux/action";

import { Link } from "react-router-dom";
import styles from "../styles/productlist.module.css"
function ProductList(){

       
    const products = useSelector(state => state.productReducer.products)
    
    const dispatch = useDispatch();

       useEffect (()=>{
        fetch("https://fakestoreapi.com/products")
        .then(response => response.json())
        .then (data => dispatch (setProducts(data)));
       },[dispatch])


    return(
        <div>

            <div className={styles.main1}>  {products.map(item=>(

                    <div className={styles.productcard} key={item.id}>

                        <Link to={`/products/${item.id}`}>

       <div> <img className={styles.productcardimg } src={item.image} alt="" ></img> </div>

                    <div className={styles.productcardtitle}> {item.title} </div> </Link>

                    <div className={styles.productcarddesc}> {item.description} </div>

                    <div className={styles.price}>₹ {item.price} </div>
                    
              
        

            <button className={styles.addbtn} onClick={() => dispatch(addToCart(item))}>Add to cart</button>



                    </div>
                    
                ))}

            </div>


        </div>
    )
}
export default ProductList