import { Search } from "lucide-react";

const SearchBar = ({ value, onChange }) => (
  <div className="flex h-12 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
    <input
      id="search"
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search for items (e.g. iPhone, wallet, ID card...)"
      className="flex-1 px-4 text-sm text-gray-800 outline-none placeholder:text-gray-400"
    />
    <button type="button" aria-label="Search" className="flex w-14 cursor-pointer items-center justify-center bg-primary text-white hover:opacity-90">
      <Search size={22} />
    </button>
  </div>
);

export default SearchBar;
