import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaSearch, FaUser, FaHeart, FaShoppingBag } from "react-icons/fa";

const Navbar = () => {
  return (
    <>
      <nav className="navbar-custom">
        <div className="nav-left">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

      
        <div className="nav-logo">
          <h2>One<span>V</span>ibe</h2>
        </div>

        
        <div className="nav-right">
          <FaSearch />
          <FaUser />
          <FaHeart />
          <FaShoppingBag />
        </div>
      </nav>
      


    </>
  )
}

export default Navbar
