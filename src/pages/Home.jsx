import { Search, FileText, Plus, Link2, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import ItemCard from "../components/items/ItemCard";
import { dummyItems } from "../utils/dummyItems";

const features = [
  {
    icon: FileText,
    title: "Easy Reporting",
    text: "Post lost or found items in minutes.",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: Search,
    title: "Quick Search",
    text: "Find items with powerful filters.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Link2,
    title: "Contact Finder",
    text: "Connect with finders safely and directly.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: ShieldCheck,
    title: "Campus Safe",
    text: "Build a more helpful and caring community.",
    color: "bg-blue-100 text-blue-600",
  },
];

const Home = () => {
  return (
    <div className="w-full">
      {/* HERO */}
      <section className="relative w-full overflow-hidden pt-20 pb-28 px-6">
        <img
          src="/background_overlay_img.jpeg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Lost Something?
            <br />
            Let's Find It Together
          </h1>
          <p className="mt-4 text-sm md:text-base text-gray-200">
            A safer, more connected campus for everyone. <br />
            Report, search and help return lost items to their owners.
          </p>

          {/* Search bar */}
          <div className="mt-8 flex max-w-xl mx-auto bg-white rounded-lg overflow-hidden">
            <input
              type="search"
              placeholder="Search for items (e.g. iPhone, wallet, ID card...)"
              className="flex-1 px-4 py-3 text-sm text-gray-800 outline-none"
            />
            <button
              type="button"
              className="flex w-14 items-center justify-center bg-primary text-white hover:opacity-90 cursor-pointer"
            >
              <Search size={20} />
            </button>
          </div>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/report"
              className="flex items-center gap-2 bg-red-500 text-white font-medium px-6 py-3 rounded-lg hover:opacity-90"
            >
              <FileText size={18} /> Report Lost Item
            </Link>
            <Link
              to="/report"
              className="flex items-center gap-2 bg-primary text-white font-medium px-6 py-3 rounded-lg hover:opacity-90"
            >
              <Plus size={18} /> Report Found Item
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative z-10 -mt-14 max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f) => (
          <div
            key={f.title}
            className="bg-white rounded-xl shadow-md p-6 text-center"
          >
            <div
              className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center ${f.color}`}
            >
              <f.icon size={22} />
            </div>
            <h3 className="mt-3 font-semibold text-gray-800">{f.title}</h3>
            <p className="mt-1 text-sm text-gray-500">{f.text}</p>
          </div>
        ))}
      </section>

      {/* RECENTLY POSTED */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Recently Posted</h2>
          <Link
            to="/browse"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {dummyItems.slice(0, 4).map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
