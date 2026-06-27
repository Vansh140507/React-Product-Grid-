import React from "react";
import ReactDOM from "react-dom/client";

// function Greet(props){
//     console.log(props)
//     return (
//     <>
        
//     <h1 http://localhost:1234style={{color:"red",background:"yellow"}}>hello  {props.name} {props.lastname} </h1>
//     <img src="https://images.pexels.com/photos/3131634/pexels-photo-3131634.jpeg?cs=srgb&dl=pexels-jplenio-3131634.jpg&fm=jpg" style={{height:"500px",width:"1000px"}}></img>
//     </>
//     )  
// };
// let element = <Greet name = "Vansh" lastname = "bhatnagar" />
// const root = ReactDOM.createRoot(document.getElementById('head'))
// root.render(element)

// let name  = "Vansh"

// const element2 = (
//     <>
//     <h1>how are you {name}</h1>
//     <h2>Bhatnagar</h2>
//     </>
// )
// root.render(element2)




function Card(props){
    console.log(props)
    return(
        <div className="cardx">
        <img style={{height:"38vh", width : "22vw"}} src={props.link} ></img>
        <h2>{props.product}</h2>
        <h3> {props.discount}</h3>
        <h3> {props.price} {e}</h3>
        </div>
    
)

}
let e = "rs"
const arr = [{link : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR34likWZnjNwskpVrd-uZCft-tUGP32pkKV8_mzhXyGg&s=10", product:"Kurta" ,discount :"30-40%"  ,price :"400"},{ link : "https://img1.junaroad.com/uiproducts/22035406/pri_175_p-1755172267.jpg",product:"lehnga", discount :"40-50%" , price :"600"},
    { link : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnl2BoApsTusLwhDIHNHjedHuRJQjLDpZQnJgNsFrAVw&s=10",product : "shirt", discount :"35-70%" , price :"1000"},{link :"https://jimmyluxury.in/cdn/shop/files/IMG_8512_copy.jpg?v=1766741682&width=2048" ,product : "jeans" ,discount :"70-80%" , price :"800"},
    {link : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_TCGO12k1e4QVrkRqVNS0tpUzn2B-wj-rdsRVlYXyVg&s=10",product : "jacket", discount :"10-40%" , price:"2000"},{link : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGXUg9qjwBmAEslf4b0aRzM5eE8wAAUCfFiu_SjIQcxQ&s", product : "t-shirt", discount :"50-60%" , price :"1800"},
    {link : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxTKC2-5eoS8zPRHhpDa5l9V_y0xD-DDd9-CLVx7SWNg&s=10",product : "pant" ,discount :"60-70%" , price :"1200"},{link : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmFl1v6QARiXWkJQczY18ttKh9bCHeGxLo7h1cRnRhfw&s", product : "shoes", discount :"60-70%",  price :"2200"}
]
function App(){
    return(
    <div>

    <div className="header1">
        <img style={{height:"18vh"}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh6a5CsSfV3eeh0ycAo1NRl8YXcSd3N3GUohSZRB9aKg&s"></img>
        <button>Men</button>
        <button>Women</button>
        <button>Kids</button>
        <button>Beauty</button>
        <button>Studio</button>
        <input placeholder="search for products brands and more"></input>
        <button>Profile</button>
        <button>Wishlist</button>
        <button>Bag</button>
        
    </div>
    <div style={{display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"center", gap:"1vw"}}>


    {
        arr.map((value,index) => <Card key={index} link = {value.link}  product ={value.product} discount ={value.discount} price={value.price} />)
    }


    <img style={{width:"99vw", height:"60vh",marginTop:"20px"}} src="https://mir-s3-cdn-cf.behance.net/project_modules/fs/c1d44e47034865.586e1a03d8cbf.jpg"></img>
    </div>

    </div>
    
)
}
const root = ReactDOM.createRoot(document.getElementById('head'))
root.render(<App/>)



