import ItemCard from "./ItemCard";

const ItemGrid = ({ items }) => {
  if (items.length === 0) {
    return <div className="py-16 text-center font-medium text-gray-500">No items found</div>;
  }

  return (
    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default ItemGrid;
