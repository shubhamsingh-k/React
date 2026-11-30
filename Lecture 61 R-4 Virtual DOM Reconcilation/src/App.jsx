import { useState } from "react";
import Key from "./components/Key";
import './App.css'

function Counter(){
  const [count, setCount] = useState(0)


// function increment(){
// setCount((prev) => prev + 1)
// }


// function App() {
//   const [count, setCount] = useState(0)

//  function counter(){
//   setCount((pre) , => pre +1)
//  }

  return (

    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
    </div>
  )};

    function App(){
      const  [changeTag, setChangeTag] = useState(true);
      return(
        <div>    
         
        {/* <h1>Hii</h1>
        <h1>hello</h1>
        {changeTag ?(
          <div>
            <Counter/>
            </div> ) :
             (<section><Counter/>
            </section>)} */}


        {/* <div className={changeTag ? "active" : "inactive"}>
          <counter/>
        </div> */}
        {/* {changeTag ? <Counter/> : <Counter/>} */}
        {/* <button onClick={() => setCount((pre) => pre + 1)}>increment</button> */}
        {/* <button onClick={() => setChangeTag((prev) => !prev)}>Change Tag</button> */}
        <Key/>
      </div>
  );
}
      


// console.log(<h1 id='1'>
//   <p className='red'>hello</p>
//   <p> </p>hii
//   </h1>)

  // console.log(<App/>)
export default App;
