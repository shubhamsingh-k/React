
import ControlledComponent from './components/ControlledComponent'
import UnControlledComponent from './components/UnControlledComponent'
import UnControlledComponentUseRef from "./components/UnControlledComponentUseRef";

function App() {
  // const [name, setName] = useState("");
  //  const [email, setEmail] = useState("");
//   //   const [password, setPassword] = useState("");

// const [form , setForm] = useState({name:"" , email:"" ,password:""});

//   function signup(e){
//     e.preventDefault()
//     console.log("form submitted")
//     // console.log({name, email, password});
//     console.log(form);
//   }

//   function handleInput(){
//     // let value = e.target.value;
//     // let name = e.target.name;

//     const {value , name} = e.target;
//     setForm((prev) => ({...prev , [name] : value}))
//   }
//   console.log("re rendered");
  return (
    <div>
{/* //      <h1>Form in React</h1>
//      <form action="" onSubmit={signup}>
//       <label htmlFor=''>Name: </label>
//       <input type="text" name="name" id='name'  */}
{/* //       // onInput={(e) => setName(e.target.value)}
//       onInput={handleInput}
//       />
//       <br/>
//       <label htmlFor=''>Email: </label>
//       <input type="text" name="email" id='email'  */}
{/* //       // onInput={(e) => setEmail(e.target.value)}
//       onInput={handleInput}
//       />
//       <br/>
//       <label htmlFor=''>Password: </label>
//       <input type="text" name="password" id='password' 
//       // onInput={(e) => setPassword(e.target.value)}
//       onInput={handleInput}
//       />
//       <br/>
//       <button>Submit</button>
//      </form> */}
     <ControlledComponent/>
     <UnControlledComponent/>
     <UnControlledComponentUseRef/>
    </div>
  )
}

export default App
