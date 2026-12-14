import { useMemo ,useState } from 'react'
import './App.css'
import ChildComponent from './components/ChildComponent';
import { useCallback } from 'react';


function calculateTotalSum(){
  let sum = 0;
  
  for(let i =0;i<1000000000 ; i++){
    sum += i;
    
  }
  return sum;

}


function App() {
  const [count , setCount] = useState(0);

const value  =  useMemo(() => {      //unnecessary render se bachata hai " memo() "
  console.log("hell yeah!")
  return calculateTotalSum();
}, []);


// function printHello(){     //re create on every re render with new reference
//   console.log("hii hello hell yeah!");
// }

// function printHello2(){
//   console.log("hell yeah!");
// }

// console.log(printHello == printHello2);

const memoizedPrintHello = useCallback(() => {
   console.log("hii hello hell yeah!")
}, []);

let obj = {
  count : 136,
  printHello : memoizedPrintHello,
}

  return (
    <div>
     <p>value: {count}</p>
     <button onClick={() => setCount((p) => p+1)}>Click</button>

     <p>Total sum : {value}</p>
     {/* <ChildComponent count={count}/> */}
     <ChildComponent {...obj}/>
    </div>
  )
}

export default App;
