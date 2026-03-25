import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaSearch, FaUser, FaHeart, FaShoppingBag } from "react-icons/fa";

const Navbar = () => {
  return (
<>
<div class="hero">
  <div class="overlay">
    <div class="content">
      <h2><span>Quality</span> That Matters</h2>
      <button>Shop Now</button>
    </div>
  </div>
</div>


<div class="container">
  <h1 class="title">BEST SELLERS</h1>

  <div class="products">


    <div class="card">
      <div class="img-box">
        <img src="https://onevibe.in/cdn/shop/files/H4352ef51b0f44eff8cd8b6b83ec29d4cs.jpg?v=1768376737&width=360" alt=""/>

        <div class="icons">
          <span>❤</span>
          <span>⤢</span>
          <span>👁</span>
        </div>

        <button class="btn">Select options</button>
      </div>

      <h3>Urban Sling Bag</h3>
      <p class="price">
        ₹1,195 <span>₹2,790</span>
      </p>

      <div class="colors">
        <span class="brown"></span>
        <span class="black"></span>
        <span class="gray"></span>
      </div>
    </div>

        <div class="card">
      <div class="img-box">
        <img src="https://onevibe.in/cdn/shop/files/Variant_01.jpg?v=1764789590&width=360" alt=""/>

        <div class="icons">
          <span>❤</span>
          <span>⤢</span>
          <span>👁</span>
        </div>

        <button class="btn">Select options</button>
      </div>

      <h3>Urban Sling Bag</h3>
      <p class="price">
        ₹1,195 <span>₹2,790</span>
      </p>

      <div class="colors">
        <span class="brown"></span>
        <span class="black"></span>
        <span class="gray"></span>
      </div>
    </div>

            <div class="card">
      <div class="img-box">
        <img src="https://onevibe.in/cdn/shop/files/Main_12_-_Copy.jpg?v=1756929482&width=360" alt=""/>

        <div class="icons">
          <span>❤</span>
          <span>⤢</span>
          <span>👁</span>
        </div>

        <button class="btn">Select options</button>
      </div>

      <h3>Urban Sling Bag</h3>
      <p class="price">
        ₹1,195 <span>₹2,790</span>
      </p>

      <div class="colors">
        <span class="brown"></span>
        <span class="black"></span>
        <span class="gray"></span>
      </div>
    </div>



    <div class="card">
      <div class="img-box">
        <img src="https://onevibe.in/cdn/shop/files/24aaf62b45e339fc742bd843158012a5.webp?v=1738373283&width=360" alt=""/>

        <div class="icons">
          <span>❤</span>
          <span>⤢</span>
          <span>👁</span>
        </div>

        <button class="btn">Select options</button>
      </div>

      <h3>Document Bag</h3>
      <p class="price">
        ₹1,955 <span>₹2,955</span>
      </p>

      <div class="colors">
        <span class="gray"></span>
        <span class="black"></span>
      </div>
    </div>

  </div>
</div>
</>

    
  )
}

export default Navbar