import React from "react";
import { Link, useNavigate } from "react-router-dom";

function ProductCard({ product, addToCart }) {

  const navigate = useNavigate()
  return (
    <div
      className="
      bg-white
      rounded-2xl
      shadow-lg
      overflow-hidden
      hover:shadow-2xl
      hover:-translate-y-2
      transition
      duration-300
      "
    >
      <Link to={`/product/${product.id}`}>
       <img
src={product.images?.[0]}
alt={product.title}
onError={(e)=>{
 e.target.src="https://via.placeholder.com/300"
}}
className="
w-full
h-72
object-contain
bg-white
p-4
"
/>

      </Link>
    
      <div className="p-5">

        <h2
          className="
          text-xl
          font-bold
          text-gray-800
          "
        >
          {product.title}
        </h2>

        <p
          className="
          text-green-600
          text-2xl
          font-bold
          mt-2
          "
        >
          ₹{product.price}
        </p>

        <p
          className="
          text-yellow-500
          mt-2
          "
        >
          ⭐ {product.rating}
        </p>

        <button onClick={() => {
          addToCart(product)
        }}
          className="
          mt-5
          w-full
          bg-yellow-400
          py-3
          rounded-xl
          font-semibold
          hover:bg-yellow-500
          transition
          "
        >
          Add To Cart
        </button>

      </div>
    </div>
  );
}

export default ProductCard;