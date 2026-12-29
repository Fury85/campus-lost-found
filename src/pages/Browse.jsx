import { useState } from "react";
import dummyItems from "../utils/dummyItems";
import FilterSidebar from "../components/items/FilterSidebar";
import SearchBar from "../components/items/SearchBar";
import TypeTabs from "../components/items/TypeTabs";
import ItemGrid from "../components/items/ItemGrid";
import SelectBox from "../components/common/SelectBox";

const sortOptions = [
  { value: "latest", label: "Latest" },
  { value: "oldest", label: "Oldest" },
];

const Browse = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [sortBy, setSortBy] = useState("latest");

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
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row">
        <FilterSidebar
          category={selectedCategory}
          location={selectedLocation}
          onCategoryChange={setSelectedCategory}
          onLocationChange={setSelectedLocation}
          onClear={() => {
            setSelectedCategory("all");
            setSelectedLocation("all");
          }}
        />
        <section className="min-w-0 flex-1">
          <SearchBar value={searchText} onChange={setSearchText} />
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <TypeTabs items={dummyItems} activeTab={activeTab} onChange={setActiveTab} />
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm text-gray-500">Sort by:</label>
              <div className="w-32">
                <SelectBox id="sort" value={sortBy} onChange={setSortBy} options={sortOptions} />
              </div>
            </div>
          </div>
          <ItemGrid items={sortedItems} />
        </section>
      </div>
    </div>
  );
};

export default Browse;
