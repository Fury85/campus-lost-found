import { useState } from "react";
import ItemCard from "../components/items/ItemCard";
import dummyItems from "../utils/dummyItems";
const categories = ["Accessories", "Electronics", "ID Card", "Books"];
const locations = [
  "Library",
  "Classroom",
  "Playground",
  "Main Hall",
  "Canteen",
];

const Browse = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [sortBy, setSortBy] = useState("latest");

  const lostCount = dummyItems.filter((item) => item.type === "lost").length;
  const foundCount = dummyItems.filter((item) => item.type === "found").length;

  const filteredItems = dummyItems.filter((item) => {
    const matchesTab = activeTab === "all" || item.type === activeTab;
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchText.trim().toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchesLocation =
      selectedLocation === "all" || item.location === selectedLocation;
    return matchesTab && matchesSearch && matchesCategory && matchesLocation;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === "latest") {
      return new Date(b.date) - new Date(a.date);
    }
    return new Date(a.date) - new Date(b.date);
  });

  return (
    <div className="flex gap-5">
      <section className="left-section w-1/5 max-h-screen bg-red-300">
        <div className="flex items-center justify-between px-5 pt-3">
          <h2 className="text-xl font-bold">Filters</h2>
          <button
            onClick={() => {
              setSelectedCategory("all");
              setSelectedLocation("all");
            }}
            className="font-medium cursor-pointer"
          >
            Clear All
          </button>
        </div>
        <div className=" flex flex-col p-5 gap-2">
          <label className="text-xl font-bold" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            className="w-40 font-medium"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
            }}
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col p-5 gap-2">
          <label className="text-xl font-bold" htmlFor="location">
            Location
          </label>
          <select
            id="location"
            className="w-40 font-medium"
            value={selectedLocation}
            onChange={(e) => {
              setSelectedLocation(e.target.value);
            }}
          >
            <option value="all">All Locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="right-section w-4/5 max-h-screen flex flex-col">
        <div className="search-section">
          <input
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
            className="bg-black/10 text-black"
            type="search"
            name="Search"
            id="search"
          />
        </div>

        <div className="top-section flex items-center justify-between gap-2">
          <div className="btns flex gap-6">
            <button
              onClick={() => setActiveTab("all")}
              className="font-bold text-xl px-8 py-2 hover:cursor-pointer"
            >
              All ({dummyItems.length})
            </button>
            <button
              onClick={() => setActiveTab("lost")}
              className="font-bold text-xl px-8 py-2 hover:cursor-pointer"
            >
              Lost ({lostCount})
            </button>
            <button
              onClick={() => setActiveTab("found")}
              className="font-bold text-xl px-8 py-2 hover:cursor-pointer"
            >
              Found ({foundCount})
            </button>
          </div>

          <div className="sort">
            <label htmlFor="sort">Sort by :</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              id="sort"
              className="w-24 font-medium"
            >
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center text-gray-600 font-medium">
            No items Found
          </div>
        ) : (
          <div className="cards-section grid grid-cols-3 gap-5">
            {sortedItems.map((items) => (
              <ItemCard key={items.id} item={items} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Browse;
