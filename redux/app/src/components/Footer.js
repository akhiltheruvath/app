import styles from "../styles/footer.module.css"
function Footer(){
    return(
        <div>
               <div className={styles.main}>
            <div className="container-fluid">
                <div className="row">

               
                    <div className="col"></div>

                      <div className="col">Products

                        <div className="">Md Bootstrap</div>
                        <div className="">Brand flow</div>
                      </div>
                      

                        <div className="col">Usefull links

                            <div className="">your account</div>
                             <div className="">shiping rate</div>
                              <div className="">help</div>


                        </div>



                          <div className="col">Contact
                              <p className="footer-info">
    <i className="fa fa-map-marker"></i> New York, NY 10012, US
  </p>

  <p className="footer-info">
    <i className="fa fa-envelope"></i> info@example.com
  </p>

  <p className="footer-info">
    <i className="fa fa-phone"></i> +01 234 567 88
  </p>

  <p className="footer-info">
    <i className="fa fa-print"></i> +01 234 567 89
  </p>
   </div>
       </div>
         </div>
           </div>

        </div>
    )
}
export default Footer