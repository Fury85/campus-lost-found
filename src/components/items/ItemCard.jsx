import { MapPin, Clock4 } from "lucide-react";
import { timeAgo } from "../../utils/timeAgo";

const ItemCard = ({ item }) => {
  return (
    <div className="w-full h-full rounded-2xl shadow-2xl bg">
      <div className="relative w-full h-52.5">
        <img
          className="w-full h-full object-cover overflow-hidden rounded-t-2xl"
          src={item.imageUrl}
          alt={item.title}
        />
        <span
          className={`absolute top-2 left-3 px-2 py-1 rounded-lg text-sm font-bold capitalize ${
            item.type === "lost"
              ? "bg-red-500 text-white"
              : "bg-green-500 text-white"
          }`}
        >
          {item.type}
        </span>
      </div>

      <div className="mt-5 px-5">
        <h3 className="text-lg font-bold">{item.title}</h3>
        <p className="flex items-center gap-2 text-sm text-gray-600 my-2">
          <MapPin strokeWidth={1} />
          {item.location}
        </p>
        <p className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <Clock4 strokeWidth={1} />
          {timeAgo(item.date)}
        </p>
      </div>
    </div>
  );
};

export default ItemCard;
