import React from 'react';

function ProductCard({ product }) {
  return (
    <div className="border rounded shadow-md p-4">
      <h3 className="text-lg font-bold">{product.name}</h3>
      <p>{product.description}</p>
      <p className="text-green-600 font-semibold">₹{product.price}</p>
    </div>
  );
}

export default ProductCard;