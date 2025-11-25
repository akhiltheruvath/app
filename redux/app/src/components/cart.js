import {  useSelector,useDispatch } from "react-redux"
import styles from "../styles/cart.module.css"
import { increaseQuantity,decrementQuantity } from "../redux/action";

function Cart(){


     
     const cart = useSelector(state => state.productReducer.cart)

     const dispatch = useDispatch();
    
    if (cart.length ===0)return <h1>cart is empty</h1>;


    return(
        <div className={styles.cartmain}>
            {/* <h1>Your Cart items</h1> */}

            {cart.map(item=>(

                <div className={styles.cartitems} key={item.id} >

              <div className={styles.cartimg}> <img style={{width:"100%",height:"100%",objectFit:"contain"}} src={item.image}  alt=""/> 

                     
                    
                    </div>

                    <div className={styles.title}> {item.title} </div>


                    <div className={styles.cartbtn}>
                        
                <button className={styles.cartbtn} onClick={() => dispatch(decrementQuantity(item.id))}>-</button>

                     <div style={{fontWeight:"bold",width:"150PX",textAlign:"center"}}>  {item.quantity} 
                        
                        
                          </div>
                     
                <button className={styles.cartbtn}  onClick={()=>dispatch(increaseQuantity(item.id))}>+</button>
                    
                     </div>

         <div className={styles.item_price}>
         <div style={{fontWeight:"bolder",fontSize:"25px"}}>
         Total₹{(item.price * item.quantity).toFixed(2)} 
         </div>
       
  <div style={{fontWeight:"bolder"}}>Unit Price: ₹{item.price}</div>
        
     
               
                     </div>

                   </div>
            ))}

        </div>
    )
}
export default Cart


