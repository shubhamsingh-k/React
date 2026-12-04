import { useState } from 'react'
import './App.css'
import { Link, Outlet, Route, Routes, useParams } from "react-router";
import NotFoundPage from './components/NotFoundPage';
import Login from './components/Login';
import Dashboard from './components/Dashboard';


const products = [
  {
  id : 1,
  title : "Iphone 18 pro" ,
} ,
 {
  id : 2,
  title : "Iphone 19 pro" ,
}
];



function Home(){
  return (
    <div>
         <h1>Home</h1>
         <div>
          {
            products.map((p) => <section><Link to={`/product-page/${p.id}`}>{p.title}</Link></section>)

          }
         </div>
    </div>
  )
   
}

function ProductPage(){

  const {id} = useParams();
  const data = products.find((p) => p.id === Number(id));

  return (
  <div>
    <h1>Product Page</h1>;
    {data ? <p>{data.title}</p> : "No Product Found"}
  </div>
  ) ;
}

function AboutUs(){
  return  <h1>About Us</h1>
}

function Navbar(){
  return (
    <>
     <ul>
        <Link to={"/"}>Home</Link>
        <br/>
        <Link to={"/product-page"}>Product Page</Link>
        <br/>
        <Link to={"/about-us"}>About Us</Link>
        <br/>
         <Link to={'/login'}>Login</Link>
        <br/>
        <a href='/contact-us'>Contact Us</a>
        
        </ul>
        <Outlet/>
        </>
     
  )
}


function App() {
  const [page, setPage] = useState("home")

  return (
    <Routes>
      <Route path='/' element={<Navbar />}>
      <Route path='/' element={<Home/>}/>
      <Route path='/product-page' element={<ProductPage />}/>
      <Route path='/about-us' element={<AboutUs />}/>
      <Route path='/dashboard' element={<Dashboard />}/>
      </Route>

       <Route path='/contact-us' element={<h1>Contact Us Page</h1>}/>
       <Route path='/login' element={<Login/>}/>
       <Route path='*' element={<NotFoundPage />}/>
    </Routes>
  );
  
}

export default App

{/* //  <ul>
//       <li onClick={() =>setPage("home")}>Home</li>
//       <li onClick={() => setPage("productPage")}>Product Page</li>
//       <li onClick={() => setPage("aboutUs")}>About Us</li>
//      </ul>



//     {page == "home" && <Home/>}
//     {page == "productPage" && <ProductPage/>}
//     {page == "aboutUs" && <AboutUs/>} */}