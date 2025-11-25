
import { useNavigate } from 'react-router-dom';
import styles from "../styles/login.module.css"
function LogInPage(){

    const navigate = useNavigate();
      async function handleLoginClick(){

            let payload={
                username:document.getElementById("username").value,
                password:document.getElementById("password").value, }
            let response=await fetch ("https://dummyjson.com/auth/login",{
                method:"POST",
                headers:{"content-type": "application/json"},
                body:JSON.stringify(payload)   });
            let data=await response.json();
            console.log(data)

      localStorage.setItem("authtoken",data.accessToken);navigate("/home")  }

    return(
        <div className={styles.body}>
        <div style={{  height:"700px",}} class="container">
        <div class="row">

       <div style={{height:"500px",backgroundColor:"#2b3b9b",display:"flex",justifyContent:"center",alignItems:"center", marginTop:"100px"}} class="col">
                        
          <div className={styles.textarea}>Login Page

         <div className={styles.text}>Start with journey with us</div>
        </div>
  </div>

         <div style={{display:"flex",flexDirection:"column", marginTop:"100px", backgroundColor:"white"}} class="col">

                    <h1>welcome back</h1>

                     <div className={styles.inputarea}>

                    <input placeholder="username" id="username"></input>

                    <input placeholder="password" id="password"></input>

                    </div>

                   <div className={styles.logbutton}>

                  <button className={styles.logbtn} onClick={handleLoginClick}> Log In</button>

                    </div>

                </div>

            </div>



        </div>




        </div>
       
    )
}
export default LogInPage