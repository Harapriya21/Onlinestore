import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 hover:scale-105 transition">
      <img src={product.image} alt={product.name} className="w-full h-40 object-cover" />
      <h2 className="text-lg font-semibold mt-2">{product.name}</h2>
      <p>₹{product.price}</p>
      <p>⭐ {product.rating}</p>
      <button className="bg-blue-500 text-white px-4 py-2 mt-2 rounded">
        Add to Cart
      </button>
    </div>
  );
};
export default ProductCard;