import React from 'react'
import { NavLink } from 'react-router'
import './Navbar.css'

const NavBar = () => {
  return (
    <nav className="navbar">
      <ul>
        <li><NavLink to="/" className={({isActive})=>isActive?'isActive':''}>Home</NavLink></li>
        <li><NavLink to="/about"  className={({isActive})=>isActive?'isActive':''}>About</NavLink></li>
        <li><NavLink to="/contact"  className={({isActive})=>isActive?'isActive':''}>Contact</NavLink></li>
        <li><NavLink to="/header"  className={({isActive})=>isActive?'isActive':''}>Header</NavLink></li>
      </ul>
    </nav>
  )
}

export default NavBar