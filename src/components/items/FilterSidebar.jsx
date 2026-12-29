import SelectBox from "../common/SelectBox";

const categories = ["Accessories", "Electronics", "ID Card", "Books"];
const locations = ["Library", "Classroom", "Playground", "Main Hall", "Canteen"];

const toOptions = (allLabel, list) => [
  { value: "all", label: allLabel },
  ...list.map((x) => ({ value: x, label: x })),
];

const FilterSidebar = ({ category, location, onCategoryChange, onLocationChange, onClear }) => (
  <section className="h-fit w-full shrink-0 rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:w-64">
    <div className="flex items-center justify-between">
      <h2 className="text-base font-bold text-gray-900">Filters</h2>
      <button onClick={onClear} className="cursor-pointer text-sm font-medium text-primary hover:underline">
        Clear All
      </button>
    </div>
    <div className="mt-5">
      <label htmlFor="category" className="mb-2 block text-sm font-bold text-gray-900">Category</label>
      <SelectBox id="category" value={category} onChange={onCategoryChange} options={toOptions("All Categories", categories)} />
    </div>
    <div className="mt-5">
      <label htmlFor="location" className="mb-2 block text-sm font-bold text-gray-900">Location</label>
      <SelectBox id="location" value={location} onChange={onLocationChange} options={toOptions("All Locations", locations)} />
    </div>
  </section>
);

export default FilterSidebar;
