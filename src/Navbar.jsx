import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FaSearch, FaUser, FaHeart, FaShoppingBag, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {

  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar-custom">

      {/* LOGO */}
      <div className="nav-logo">
        <h2>One<span>V</span>ibe</h2>
      </div>

      {/* MENU */}
      <div className={`nav-left ${open ? "active" : ""}`}>
        <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
        <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
      </div>

      {/* RIGHT SIDE */}
      <div className="nav-right">
        <FaSearch className="icon" />
        <FaUser className="icon" />
        <FaHeart className="icon" />

        <div className="cart-icon">
          <FaShoppingBag className="icon" />
          <span className="cart-count">2</span>
        </div>

        {/* MENU BUTTON */}
        <div className="menu-btn" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>

    </nav>
  )
}

export default Navbar