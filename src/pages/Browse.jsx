import { useState } from "react";
import ItemCard from "../components/items/ItemCard";
import dummyItems from "../utils/dummyItems";
const categories = ["Accessories", "Electronics", "ID Card", "Books"];

const Browse = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredItems = dummyItems.filter((item) => {
    const matchesTab = activeTab === "all" || item.type === activeTab;
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchText.trim().toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    return matchesTab && matchesSearch && matchesCategory;
  });

  return (
    <div className="flex gap-5">
      <section className="left-section w-1/5 max-h-screen bg-red-300">
        <select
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

        <div className="heading-section flex items-center justify-between gap-2">
          <div className="headings flex gap-6">
            <button
              onClick={() => setActiveTab("all")}
              className="font-bold text-xl px-8 py-2 hover:cursor-pointer"
            >
              All
            </button>
            <button
              onClick={() => setActiveTab("lost")}
              className="font-bold text-xl px-8 py-2 hover:cursor-pointer"
            >
              Lost
            </button>
            <button
              onClick={() => setActiveTab("found")}
              className="font-bold text-xl px-8 py-2 hover:cursor-pointer"
            >
              Found
            </button>
          </div>

          <div className="sort"></div>
        </div>

        <div className="cards-section grid grid-cols-3 gap-5">
          {filteredItems.map((items) => (
            <ItemCard key={items.id} item={items} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Browse;
