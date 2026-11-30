import  { useState } from "react";



function Product({name}) {
    const [quantity, setQuantity] = useState(0);
  return (
    <div>
        <h3>{name}</h3>
        <button onClick={() => setQuantity((prev) => prev + 1)}>
            Quantity : {quantity}</button>
    </div>
  )
};



function Key() {
const [products , setProducts] = useState([
    { id:1 , name: "Mouse"},
    { id:2 , name: "Keyboard"},
    { id:3 , name: "Monitor"},
    { id:4 , name: "Headphone"},

]);

function removeFirstProduct() {
    setProducts((prev) => prev.slice(1))
}
    // const students = ["Aditya" , "Zoya" , "Shubham"]
  return (
    <>
    <ul>
        {products.map(({id , name}, i)   => (
            <Product key = {id} name={name}/>
        ))} 

    </ul>
    <button onClick={(removeFirstProduct)}>Remove First Product</button>
    </>
    // <ul>{students.map((e) => {
    //     <li key = {e}>{e}</li>
    // })}</ul>
);
  
}

export default Key;