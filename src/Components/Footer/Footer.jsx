import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {

    const day=new Date()

  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="f-left">
              <h3>Food Buddy</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum maxime architecto commodi sint! Eligendi, iste</p>
              <div className="footer-social-icon">
                <img src={assets.facebook_icon}alt="" />
                <img src={assets.twitter_icon}alt="" />
                <img src={assets.linkedin_icon}alt="" />
              </div>
            </div>
            <div className="f-center">
                <h2>Let's Talk</h2>
                <ul>
                    <li>food@gmil.com</li>
                    <li>+91 893434345</li>
                </ul>
              
            </div>
            <div className="f-right">
            <h2>COMPANY</h2>
                <ul>
                    <li>home</li>
                    <li>About Us</li>
                    <li>Delivery</li>
                    <li>Privacy policy</li>
                </ul>


            </div>
        </div>

        <p className="footer-copy-right">
            Copyrights  &copy; {day.getFullYear()} Food buddy.com All Right Reserved
        </p>
      
    </div>
  )
}

export default Footer
