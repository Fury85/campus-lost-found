const tabs = [
  { value: "all", label: "All" },
  { value: "lost", label: "Lost" },
  { value: "found", label: "Found" },
];

const TypeTabs = ({ items, activeTab, onChange }) => (
  <div className="flex">
    {tabs.map((tab) => (
      <button
        key={tab.value}
        onClick={() => onChange(tab.value)}
        className={`cursor-pointer border-b-2 px-6 py-3 text-sm font-semibold transition-colors ${
          activeTab === tab.value
            ? "border-primary text-primary"
            : "border-transparent text-gray-600 hover:text-gray-900"
        }`}
      >
        {tab.label} (
        {tab.value === "all" ? items.length : items.filter((i) => i.type === tab.value).length})
      </button>
    ))}
  </div>
);

export default TypeTabs;
