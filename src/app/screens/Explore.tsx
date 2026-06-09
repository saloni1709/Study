import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, SlidersHorizontal, MapPin, Star, BadgeCheck } from "lucide-react";

export function Explore() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Rent");

  const tabs = ["Rent", "Buy", "Sell", "Services"];

  const items = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=400",
      title: "Scientific Calculator",
      price: "$3/day",
      rating: 4.8,
      distance: "0.3 km",
      category: "Rent",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=400",
      title: "MacBook Pro M1",
      price: "$15/day",
      rating: 4.9,
      distance: "0.5 km",
      category: "Rent",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1530878955558-a6c31b9c97f3?w=400",
      title: "Engineering Drafter",
      price: "$2/day",
      rating: 4.7,
      distance: "0.8 km",
      category: "Rent",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400",
      title: "Physics Textbook",
      price: "$25",
      rating: 4.6,
      distance: "1.2 km",
      category: "Buy",
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400",
      title: "Programming Books Set",
      price: "$45",
      rating: 4.9,
      distance: "0.7 km",
      category: "Buy",
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400",
      title: "Assignment Writing",
      price: "$20-50",
      rating: 5.0,
      distance: "0.4 km",
      category: "Services",
    },
  ];

  const filteredItems = items.filter((item) => item.category === activeTab);

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="bg-white px-6 pt-8 pb-4 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Explore</h1>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search items..."
            className="w-full pl-12 pr-12 py-3 bg-gray-50 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-600 text-white p-2 rounded-lg">
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 py-3 bg-white border-b border-gray-100">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-semibold whitespace-nowrap">
            All
          </button>
          <button className="px-4 py-2 bg-gray-50 text-gray-600 rounded-lg text-sm font-semibold whitespace-nowrap">
            Under $5
          </button>
          <button className="px-4 py-2 bg-gray-50 text-gray-600 rounded-lg text-sm font-semibold whitespace-nowrap">
            Nearby
          </button>
          <button className="px-4 py-2 bg-gray-50 text-gray-600 rounded-lg text-sm font-semibold whitespace-nowrap">
            Highly Rated
          </button>
        </div>
      </div>

      {/* Items Grid */}
      <div className="px-6 pt-4">
        <div className="grid grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(`/app/item/${item.id}`)}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition"
            >
              <div className="aspect-square bg-gray-200 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-semibold">{item.rating}</span>
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 mb-1">
                  {item.title}
                </h3>
                <p className="text-blue-600 font-bold mb-2">{item.price}</p>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <MapPin className="w-3 h-3" />
                  <span>{item.distance}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
