import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
const Navbar = () => {
  return (
    <div className="navbar">
      <img src={assets.logo} atl="" className="logo" />
      <ul className="navbar-me">
        <li>Inicio</li>
        <li>Menú</li>
        <li>aplicación móvil</li>
        <li>Contáctanos</li>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" className='icon'/>
        <div className="navbar-search-icon">
            <img src={assets.basket_icon} alt="" />
            <div className="dot"></div>
        </div>
        <button> iniciar sesión</button>
      </div>
    </div>
  )
}

export default Navbar
