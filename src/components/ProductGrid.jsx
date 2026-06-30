import React from "react";
import ProductCard from "./ProductCard";

function ProductGrid({ products, addToCart, }) {
  return (
    <div
      className="
      max-w-7xl
      mx-auto
      p-8
      grid
      grid-cols-1
      sm:grid-cols-2
      md:grid-cols-3
      lg:grid-cols-4
      gap-8
      "
    >
      {products.map((item) => (
        <ProductCard
          key={item.id}
          product={item}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default ProductGrid;