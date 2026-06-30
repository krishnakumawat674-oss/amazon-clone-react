import React from 'react'
import Cart from '../components/Cart'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'


function CartItem({cart, search, setSearch, addToCart, decreaseCart, removeCart}) {
  return (
    <div>
           <Cart cart={cart} addToCart={addToCart} decreaseCart={decreaseCart} removeCart={removeCart}/>
    </div>
  )
}

export default CartItem
