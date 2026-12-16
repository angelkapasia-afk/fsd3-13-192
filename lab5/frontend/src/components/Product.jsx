import React from "react";

const Product = ({ price, thumbnail, rating, title }) => {
  return (
    <div className="max-w-xs overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md transition-shadow duration-300 hover:shadow-xl">
      <img src={thumbnail} alt={title} className="h-56 w-full object-cover" />
      <div className="p-4">
        <h2 className="truncate text-lg font-bold text-gray-900">{title}</h2>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xl font-semibold text-emerald-600">
            ${price}
          </span>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-sm font-medium text-amber-800">
            ⭐ {rating}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Product;
