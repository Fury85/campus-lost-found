import { useState } from "react";
import ItemCard from "../components/items/ItemCard";
import dummyItems from "../utils/dummyItems";
import { Search } from "lucide-react";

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

  const tabClass = (tab) =>
    `cursor-pointer border-b-2 px-6 py-3 text-sm font-semibold transition-colors ${
      activeTab === tab
        ? "border-primary text-primary"
        : "border-transparent text-gray-600 hover:text-gray-900"
    }`;

  const selectClass =
    "w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm font-medium text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row">
        {/* ---------- Left: Filters ---------- */}
        <section className="left-section h-fit w-full shrink-0 rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:w-64">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-gray-900">Filters</h2>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSelectedLocation("all");
              }}
              className="cursor-pointer text-sm font-medium text-primary hover:underline"
            >
              Clear All
            </button>
          </div>

          <div className="mt-5">
            <label
              className="mb-2 block text-sm font-bold text-gray-900"
              htmlFor="category"
            >
              Category
            </label>
            <select
              id="category"
              className={selectClass}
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

          <div className="mt-5">
            <label
              className="mb-2 block text-sm font-bold text-gray-900"
              htmlFor="location"
            >
              Location
            </label>
            <select
              id="location"
              className={selectClass}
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

        {/* ---------- Right: Search + Tabs + Cards ---------- */}
        <section className="right-section min-w-0 flex-1">
          <div className="search-section flex h-12 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
            <input
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
              }}
              className="flex-1 px-4 text-sm text-gray-800 outline-none placeholder:text-gray-400"
              placeholder="Search for items (e.g. iPhone, wallet, ID card...)"
              type="search"
              name="Search"
              id="search"
            />
            <button
              type="button"
              className="flex w-14 cursor-pointer items-center justify-center bg-primary text-white transition-opacity hover:opacity-90"
            >
              <Search size={22} color="#ffffff" />
            </button>
          </div>

          <div className="top-section mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="btns flex">
              <button
                onClick={() => setActiveTab("all")}
                className={tabClass("all")}
              >
                All ({dummyItems.length})
              </button>
              <button
                onClick={() => setActiveTab("lost")}
                className={tabClass("lost")}
              >
                Lost ({lostCount})
              </button>
              <button
                onClick={() => setActiveTab("found")}
                className={tabClass("found")}
              >
                Found ({foundCount})
              </button>
            </div>

            <div className="sort flex items-center gap-2">
              <label htmlFor="sort" className="text-sm text-gray-500">
                Sort by:
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                id="sort"
                className={`${selectClass} w-32`}
              >
                <option value="latest">Latest</option>
                <option value="oldest">Oldest</option>
              </select>
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="py-16 text-center font-medium text-gray-500">
              No items found
            </div>
          ) : (
            <div className="cards-section mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {sortedItems.map((items) => (
                <ItemCard key={items.id} item={items} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Browse;
