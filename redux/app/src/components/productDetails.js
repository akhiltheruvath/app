import { useSelector } from "react-redux";
import { useParams} from "react-router-dom"
import { useNavigate } from "react-router-dom";
import styles from "../styles/productdetails.module.css"
function ProductDetails(){


    const navigate = useNavigate();



    const {id}=useParams();
    const products = useSelector(state => state.productReducer.products)

    const product =products.find((p)=>p.id === Number (id));

    return(
        <div style={{display:"flex",margin:"40px"}}>

            
           
      <div>
        
       <img src={product.image} alt="" style={{ maxWidth: 400 }} />
        </div>
            
            <div style={{width:"500px",height:"500px"}}>

               <h2>{product.title}</h2>

               <p> <strong>Description:</strong> {product.description}</p>

               <p><strong>Price:</strong> ${product.price}</p>

            
                
                  <button className={styles.button} onClick={() => navigate('/products')}>Back</button>
            


                <button className={styles.button}>buy now</button>

                

            </div>


        </div>
    )
}
export default ProductDetails