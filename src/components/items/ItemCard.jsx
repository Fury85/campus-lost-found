import React from "react";

const ItemCard = ({ item }) => {
  return (
    <div className="w-full h-full border rounded-lg p-4 shadow-sm">
      <div>
        <span
          className={`px-2 py-1 rounded text-sm font-medium capitalize ${
            item.type === "lost"
              ? "bg-red-100 text-red-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {item.type}
        </span>
      </div>

      <h3 className="text-lg font-semibold">{item.title}</h3>

      <p className="text-sm text-gray-600">{item.category}</p>
      <p className="text-sm text-gray-600">{item.location}</p>
      <p className="text-sm text-gray-600">{item.date}</p>
      {item.status === "resolved" && (
        <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
          Resolved
        </span>
      )}
    </div>
  );
};

export default ItemCard;
