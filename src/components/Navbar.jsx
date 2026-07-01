import React from "react";
import { Link } from "react-router-dom";
import Button from "./Button";

function Navbar({
  search,
  setSearch,
  cart,
  category,
  setCategory,
  sort,
  setSort,
  categories
}) {

  const cartcount = cart.reduce((sum,item)=>{
    return sum + item.quantity
  },0)


  return (
    <>

      {/* TOP NAVBAR */}
      <nav
        className="
        fixed
        top-0
        left-0
        w-full
        bg-zinc-900
        text-white
        px-8
        py-4
        flex
        items-center
        justify-between
        shadow-lg
        z-50
        "
      >


        <h1 className="
        text-3xl
        font-bold
        text-yellow-400
        ">
          Amazon
        </h1>


        <div className="flex flex-1 mx-10">

          <input
          type="text"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          placeholder="Search products..."
          className="
          flex-1
          bg-zinc-800
          p-3
          rounded-l-xl
          outline-none
          "
          />

<Button text="Search" className="bg-yellow-500 text-black px-6 rounded-r-xl"/>

        
        </div>



        <div className="flex items-center gap-5">

          <Link to="/">
          Home
          </Link>


          <Link to="/cart">
          🛒 Cart

          <span className="
          ml-2
          bg-red-500
          px-3
          py-1
          rounded-full
          ">
          {cartcount}
          </span>

          </Link>


          <span>
            Profile
          </span>

        </div>


      </nav>



      {/* CATEGORY NAVBAR */}
      <nav
      className="
      fixed
      top-20
      left-0
      w-full
      bg-gray-900
      text-white
      px-8
      py-3
      shadow-lg
      z-40
      "
      >


      <div className="
      flex
      gap-3
      overflow-x-auto
      "
      >


      {(categories || []).map((item)=>(

        <Button onClick={() => setCategory(item)} text={item} className={`
        px-4
        py-2
        rounded-xlg
        capitalize
        whitespace-nowrap
        
        ${
        category===item
        ?
        "bg-yellow-500 text-black"
        :
        "bg-zinc-800"
        }

        `}/>

        // <button
        // key={item}
        // onClick={()=>setCategory(item)}
        // className={}
        // >

        // {item}

        // </button>

      ))}


      </div>



      <select

      value={sort}

      onChange={(e)=>setSort(e.target.value)}

      className="
      mt-3
      bg-zinc-800
      p-2
      rounded-xl
      "

      >

      <option value="">
      Sort
      </option>

      <option value="low">
      Price Low to High
      </option>

      <option value="high">
      Price High to Low
      </option>


      </select>



      </nav>



      {/* SPACE FOR FIXED NAVBAR */}
      <div className="h-40"></div>


    </>
  )
}


export default Navbar;