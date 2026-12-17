import React, { useState } from "react";
import ItemCard from "../components/items/ItemCard";
import dummyItems from "../utils/dummyItems";

const Browse = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchText, setSearchText] = useState("");

  const filteredItems = dummyItems.filter((item) => {
    const matchesTab = activeTab === "all" || item.type === activeTab;
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchText.trim().toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="flex">
      <section className="left-section w-1/5"></section>

      <section className="right-section w-4/5 flex flex-col">
        <div className="search-section">
          <input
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

        <div className="cards-section flex items-center justify-center gap-8">
          {filteredItems.map((items) => (
            <ItemCard key={items.id} item={items} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Browse;
