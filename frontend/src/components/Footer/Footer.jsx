import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
       
        <img src={assets.logo} alt=" " />
        <p>We deliver freshly prepared meals from your favorite restaurants straight to your doorstep. Fast, reliable, and packed with care — because great food deserves great delivery</p>
        <div className="footer-social-icons">
          <img src={assets.facebook_icon} alt="" />
          <img src={assets.twitter_icon} alt="" />
          <img src={assets.linkedin_icon} alt="" />
         </div>
        </div>
         
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>

        </div>
        <div className="footer-content-right">
          <h2>Get in Touch</h2>
          <ul>
            <li>+1-21554-65452</li>
            <li>contact@tomatao.com</li>
          </ul>
        </div>

      </div>
      <hr></hr>
      <p className="footer-copyright">Copyright © 2024 Dubey'sfood.com - All Right Reserved. Made By Prayag</p>


    </div>
  )
}

export default Footer

