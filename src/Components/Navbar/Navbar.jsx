import React, { useState } from 'react'
import './Navbar.css'
import {assets} from '../../assets/assets'
import cart from '../../assets/cart.png'
import { Link } from 'react-router-dom'



const Navbar = ({setshowlogin}) => {
  const [menu,setMenu]=useState('home')
  return (
    <div className='navbar'>
       <Link to='/'><h1 className="logo">FOOD <span> Delicious</span> </h1></Link>  
        <ul className="navbar-menu">
            <Link to='/' onClick={()=>setMenu('home')} className={menu==='home'?'active':''}>Home</Link>
            <a href='#exloremenu' onClick={()=>setMenu('menu')} className={menu==='menu'?'active':'' }>Menu</a>
            <a href='#footer' onClick={()=>setMenu('contactus')} className={menu==='contactus'?'active':''}>Contact Us</a>
        </ul>

        <div className="navbar-right">
            <img src={assets.search_icon} alt="" srcset="" />
            <div className="navbar-search-icon">
            <Link to='/cart'><img src={cart} alt="" srcset="" /></Link> 
                <div className="dot"></div>
             
               
            </div>
            <button onClick={()=>setshowlogin(true)}>SIGN IN</button>
           
        </div>
      
    </div>
  )
}

export default Navbar
