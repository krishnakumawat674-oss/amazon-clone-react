import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ProuductDetails from './pages/ProuductDetails'
import CartItem from './pages/CartItem' 
import { useEffect, useState } from 'react'


function App() {
  const [search, setSearch] = useState("")
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart") 
    return saved ? JSON.parse(saved) : []
  })
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [category, setCategory] = useState("all")
  const [sort, setSort] = useState("")

  const addToCart = (item) => {
    const existingProducts = cart.find(product => product.id === item.id)

    if (existingProducts) {
      const updateCart = cart.map(product => {
        if (product.id === item.id) {
          return {
            ...product,
            quantity: product.quantity + 1
          }
        }
        return product
      })
      setCart(updateCart)
    } else {
      setCart([...cart, {
        ...item, quantity: 1
      }])
    }
  }

  const decreaseCart = (item) => {
    const existingProducts = cart.find((product) => item.id === product.id)

    if (existingProducts) {
      const updateCart = cart.map(product => {
        if (product.id === item.id) {
          return {
            ...product,
            quantity: product.quantity - 1
          }
        } return product
      })
        .filter((product => product.quantity > 0))

      setCart(updateCart)
    }
  }

  const removeCart = (item) => {
    const updateCart = cart.filter((product) => {
      return product.id !== item.id
    })
    setCart(updateCart)
  }

  const getProducts = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products?limit=0")
      const data = await response.json()
      setProducts(data.products)
      console.log(data)

    } catch (error) {
      setError("soemthing went wrong")
    } finally {
      setLoading(false)
    }
  }

  const filteredProucts =[...products].filter((item) => {
    const searchMatch =  item.title.toLowerCase().includes(search.toLowerCase())

    const categoryMatch = category === "all" || item.category === category

    return searchMatch && categoryMatch
  })
  .sort((a, b) => {
    if(sort === "low") {
      return a.price - b.price
    }
    if(sort === "high") {
      return b.price - a.price
    } 
    return 0
  })

  const categories = ["all", ...new Set(products.map((item) => item.category))]

  useEffect(() => {
    getProducts()
  }, [])

useEffect(() => {
localStorage.setItem("cart", JSON.stringify(cart))
},[cart])



  if(loading){

return (
<div className="
h-screen
bg-zinc-950
text-white
flex
items-center
justify-center
">

<h1 className="text-5xl">
Loading Products... 🛒
</h1>

</div>
)

}
if(error){

return (

<div className="
h-screen
bg-red-950
text-white
flex
items-center
justify-center
">

<h1 className="text-4xl">
Something went wrong 😔
</h1>

</div>

)

}


  return (
    <div >

      <Routes>
        <Route path='/' element={<Home products={filteredProucts} categories={categories} category={category} setCategory={setCategory}
          addToCart={addToCart} search={search} setSearch={setSearch} cart={cart} sort={sort} setSort={setSort}/>} />
        <Route path='/product/:id' element={<ProuductDetails products={products} addToCart={addToCart} />} />
        <Route path='/cart' element={<CartItem cart={cart} search={search} setSearch={setSearch} addToCart={addToCart}
          decreaseCart={decreaseCart}  removeCart={removeCart}/>} />
      </Routes>

    </div>
  )
}

export default App
