import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Link } from "react-router-dom";

function ProductDetails({ products, addToCart }) {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const navigate = useNavigate()

  if (!product) {
    return (
      <h1 className="text-center text-3xl mt-20 text-white">
        Loading...
      </h1>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-10">
<div className="flex gap-6">

 </div>
      <div
        className="
        max-w-6xl
        mx-auto
        bg-zinc-900
        rounded-3xl
        shadow-2xl
        p-10
        grid
        md:grid-cols-2
        gap-10
        items-center
      "
      >

        {/* Image */}

        <div className="flex justify-center">

          <img
            src={product.images}
            alt={product.title}
            className="
            h-96
            object-contain
            rounded-xl
            bg-white
            p-5
          "
          />

        </div>

        {/* Details */}

        <div>

          <h1 className="text-4xl font-bold">
            {product.title}
          </h1>

          <p className="text-yellow-400 text-xl mt-4">
            ⭐ {product.rating?.rate}
          </p>

          <h2 className="text-green-400 text-3xl font-bold mt-5">
            ₹ {product.price}
          </h2>

          <p className="text-gray-300 mt-6 leading-8">
            {product.description}
          </p>

          <button
            onClick={() => {
              addToCart(product)
            }}
            className="
            mt-8
            bg-yellow-500
            hover:bg-yellow-600
            text-black
            font-bold
            px-8
            py-4
            rounded-xl
            transition
          "
          >
            Add To Cart
          </button>

            <button
            onClick={() => {
              navigate('/')
            }}
            className="
            mt-8
            ml-4
            bg-green-500
            hover:bg-green-600
            text-black
            font-bold
            px-8
            py-4
            rounded-xl
            transition
          "
          >
            Home
          </button>

  <button
            onClick={() => {
              navigate('/cart')
            }}
            className="
            ml-4
            mt-8
            bg-cyan-500
            hover:bg-cyan-600
            text-white
            font-bold
            px-8
            py-4
            rounded-xl
            transition
          "
          >
            Cart
          </button>


        </div>

      </div>

    </div>
  );
}

export default ProductDetails;