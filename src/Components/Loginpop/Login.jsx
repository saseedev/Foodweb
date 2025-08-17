import React, { useState } from 'react'
import './Login.css'
import { assets } from '../../assets/assets'

const Login = ({setshowlogin}) => {
    const [currstate,setcurrState]=useState("Login")
  return (
    <div className='login-popup'>
        <form  className='login-popup-container'>
            <div className="login-popp-title">
                <h2>{currstate}</h2>
                <img  onClick={()=>setshowlogin(false)}  src={assets.cross_icon} alt="" srcset="" />
            </div>
            <div className="login-popup-inputs">
                {currstate==='Login'?<></>: <input type="text" placeholder='your name'  required/>}
               
                <input type="email" placeholder='your Email'  required/>
                <input type="password" placeholder='your Password'  required/>
            </div>
            <button>{currstate==="Sign Up"?"Creact Accout":"Login"}</button>
            <div className="login-popup-conditon">
                <input type="checkbox" required />
                <p>By Continuing i agree to the of usee & privacy policy.</p>

            </div>
            {currstate==='Login'?<p>Creat a new accont? <span onClick={()=>setcurrState('Sign Up')}>click here</span></p>
            :<p>Alerdy have an accont? <span onClick={()=>setcurrState('Login')}>Login here</span></p>}
            
            
        </form>

      
    </div>
  )
}

export default Login
