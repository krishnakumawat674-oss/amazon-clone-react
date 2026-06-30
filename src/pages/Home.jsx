import React from 'react'
import ProductGrid from '../components/ProductGrid'
import Navbar from '../components/Navbar'

function Home({products, addToCart, search, setSearch, cart, removeCart, category,  setCategory, sort, setSort, categories}) {
  return (
    <div>
      <Navbar search={search} setSearch={setSearch} cart={cart} category={category} sort={sort} setSort={setSort}  categories={categories}  setCategory={setCategory}/>
      <ProductGrid products={products} addToCart={addToCart} removeCart={removeCart}/>
    </div>
  )
} 

export default Home
