

// function ChildComponent() {
//     console.log("child component re-render")
//   return (
//     <div>ChildComponent</div>
//   )
// }

// export default ChildComponent

import React from 'react'
import { memo } from 'react';

 const ChildComponent = memo( function ({printHello})  {
     console.log("child component re-render")
  return (
  <div>ChildComponent
    <br/>
    <button onClick={printHello}>Print Hello in console</button>
  </div>);

});

 export default ChildComponent;