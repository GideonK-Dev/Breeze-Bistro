import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/js/bootstrap.min.js'
import 'bootstrap/dist/css/bootstrap.min.css'
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import AddProducts from './components/AddProducts';
import GetProducts from './components/GetProducts';
import MpesaComponent from './components/MpesaComponent';
import { useState } from 'react';
function App() {
  return (
      <Router>
    <div className="app-wrapper">  
    <div className="navbar">
      <img src="/images/bridgestone.png" alt="" className='logo'/>
        <Link className='btn bg-dark m-3 text-white link'to='/signup'>Signup</Link>
        <Link className='btn bg-dark m-3 text-white link'to='/signin'>Signin</Link>
        <Link className='btn bg-dark m-3 text-white link'to='/addproducts'>Add Products</Link>
        <Link className='btn bg-dark m-3 text-white link'to='/'>Get Products</Link>


      <div className='search-box'>
        <input type="text" placeholder='Search'/>
        <img src="/images/interface.png" alt="" />
      </div>
     
    </div>

      <Routes>
        <Route path='/signup' element={<SignUp/>}/>
        <Route path='/signin' element={<SignIn/>}/>
        <Route path='/addproducts' element={<AddProducts/>}/>
        <Route path='/' element={<GetProducts/>}/>
        <Route path='/mpesa' element={<MpesaComponent/>}/>

      </Routes>

    

      <section className="row bg-dark">

        <div className="col-md-4 text-white text-center">
            <h4>About us</h4>
            <p>Welcome to Breeze Bisto ,where great food meets a calm,refreshing atmosphere.We are passionate about creating delicious meals using fresh gradient</p>
            <p>At Breeze Bistro,we believe dining should be more than just eating ,it should be an experience vibe where you can connect and enjoy every bite</p>


        </div>

        <div className="col-md-4">
            <h4 className="text-white">Contact us</h4>
            <form action="">
                <input type="email" placeholder="Enter your email" className="form-control"/><br/>

                <textarea name="" id="" placeholder="Leave a comment" className="form-control"></textarea><br/>

                <input type="submit" className="btn btn-outline-danger" value="Send message"/>

            </form>
        


        </div>

        <div className="col-md-4">
            <h4 className='text-white'>Stay connected</h4>

            <a href="https://www.facebook.com"><img src="/images/fb.png" alt=""/></a>
            <a href="https://www.instagram.com"><img src="/images/in.png" alt=""/></a>
            <a href="https://www.x.com"><img src="/images/x.png" alt=""/></a><br /><br />

    

            <p className='text-white'>Stay connected with Breeze Bistro; follow us on Instagram,Facebook & X for tasty updates,offers and good vibes</p>


        </div>


    </section>

    <footer className="bg-muted p-3 text-center text-dark">

        <b>Developed by Gideon &copy; All rights reserved</b>

    </footer>
    </div>

    </Router>

  )
}

export default App;
