import image from "../images/image1.jpg"
import image1 from "../images/image2.jpg"
import image2 from "../images/image3.jpg"
import styles from "../styles/home.module.css"
import Carousel from 'react-bootstrap/Carousel';
 function Home(){

       var products=[
  {
    "id": 1,
    "title": " Backpack",
    "price": 109.95,
    "oldprice":400,
    "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    "rating": 6509,
    "offer": "save 50%",
    "order":"Up to off 25%"
  },
  
  {
    "id": 2,
    "title": "Mens T-Shirts ",
    "price": 22.3,
    "oldprice":40,
    "description": "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
    "rating": 5200,
    "offer": "save 60%",
    "order":"Up to off 40%"
  },
  {
    "id": 4,
    "title": "Mens Casual Slim Fit",
    "price": 15.99,
    "oldprice":20,
    "description": "The color could be slightly different between on the screen and in practice. / Please note that body builds vary by person, therefore, detailed size information should be reviewed below on the product description.",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
    "rating": 6300,
    "offer": "save 40%",
    "order":"Up to off 30%"
  },
  
  {
    "id": 7,
    "title": "White Gold Plated Princess",
    "price": 9.99,
    "oldprice":20,
    "description": "Classic Created Wedding Engagement Solitaire Diamond Promise Ring for Her. Gifts to spoil your love more for Engagement, Wedding, Anniversary, Valentine's Day...",
    "category": "jewelery",
    "image": "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_t.png",
    "rating": 9300,
    "offer": "save 59%",
    "order":"up to off 0%"
  },
  {
    "id": 8,
    "title": "Stainless Steel Double",
    "price": 10.99,
    "oldprice":15.0,
    "description": "Rose Gold Plated Double Flared Tunnel Plug Earrings. Made of 316L Stainless Steel",
    "category": "jewelery",
    "image": "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png",
    "rating": 9300,
    "offer": "save 60%",
    "order":"Up to off 20%"
  },
  {
    "id": 9,
    "title": " USB 3.0 ",
    "price": 64,
    "oldprice":80,
    "description": "USB 3.0 and USB 2.0 Compatibility Fast data transfers Improve PC Performance High Capacity; Compatibility Formatted NTFS for Windows 10, Windows 8.1, Windows 7; Reformatting may be required for other operating systems; Compatibility may vary depending on user’s hardware configuration and operating system",
    "category": "electronics",
    "image": "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_t.png",
    "rating":5200,
    "order":"Up to off 30%"
  }
]


    return(
        <div >


  <div className={styles.categoryBar}>

     <span>Watch</span>

    <span>Dress</span>

   <span>Electronics</span>

   <span>Shop</span>

    <span>Mobile</span>

    <span>Accessories</span>

    <span>Gadgets</span>
    
      </div>


{/* ----------------------------------------------------- */}


 <Carousel className={styles.carousel} data-bs-theme="dark">
      <Carousel.Item>
        <img  className={styles.carouselimage}
          src={image}
          alt="First slide"
        />
        <Carousel.Caption>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className={styles.carouselimage}
          src={image1}
          alt="Second slide"
        />
        <Carousel.Caption>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className={styles.carouselimage}
          src={image2}
          alt="Third slide"
        />
        <Carousel.Caption>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>











{/* ------------------------------------------------------------ */}


<h2> Latest collection </h2>

  <div className={styles.productGrid}>
  {products.map(prod => (
    <div key={prod.id} className={styles.card}>
      
      <img src={prod.image} alt={prod.title} className={styles.img} />


      <div style={{fontSize:"15px"}}>{prod.title}</div>

      <div style={{fontSize:"20px",fontWeight:"bold"}}> {prod.order}</div>

    </div>
  ))}
</div>







       
         





        </div>
    )
}
    export default Home