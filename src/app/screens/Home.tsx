import { useNavigate } from "react-router";
import {
  Search,
  MapPin,
  BookOpen,
  ShoppingCart,
  Tag,
  Wrench,
  FileText,
  AlertCircle,
  Calculator,
  Laptop,
  Ruler,
  TrendingUp,
  BadgeCheck,
  Star,
} from "lucide-react";

export function Home() {
  const navigate = useNavigate();

  const categories = [
    { icon: BookOpen, label: "Rent", color: "bg-blue-100 text-blue-600" },
    { icon: ShoppingCart, label: "Buy", color: "bg-green-100 text-green-600" },
    { icon: Tag, label: "Sell", color: "bg-purple-100 text-purple-600" },
    { icon: Wrench, label: "Services", color: "bg-orange-100 text-orange-600", path: "/app/services" },
    { icon: FileText, label: "Notes", color: "bg-pink-100 text-pink-600", path: "/app/resources" },
    { icon: AlertCircle, label: "Emergency", color: "bg-red-100 text-red-600", path: "/app/emergency" },
  ];

  const featuredListings = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=400",
      title: "Scientific Calculator",
      price: "$3/day",
      rating: 4.8,
      distance: "0.3 km",
      verified: true,
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=400",
      title: "MacBook Pro M1",
      price: "$15/day",
      rating: 4.9,
      distance: "0.5 km",
      verified: true,
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1530878955558-a6c31b9c97f3?w=400",
      title: "Engineering Drafter",
      price: "$2/day",
      rating: 4.7,
      distance: "0.8 km",
      verified: true,
    },
  ];

  const nearbyStudents = [
    { name: "Sarah Johnson", college: "MIT", rating: 4.9, items: 12 },
    { name: "Mike Chen", college: "MIT", rating: 4.8, items: 8 },
    { name: "Emma Wilson", college: "MIT", rating: 5.0, items: 15 },
  ];

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white px-6 pt-8 pb-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Hey, John!</h1>
            <div className="flex items-center gap-2 mt-1">
              <MapPin className="w-4 h-4" />
              <span className="text-sm text-blue-100">MIT, Cambridge</span>
            </div>
          </div>
          <button
            onClick={() => navigate("/app/notifications")}
            className="relative bg-white/20 p-3 rounded-full"
          >
            <AlertCircle className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for items, books, services..."
            className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 mt-6">
        <h2 className="font-bold text-gray-900 mb-4">Categories</h2>
        <div className="grid grid-cols-3 gap-3">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.label}
                onClick={() => cat.path ? navigate(cat.path) : navigate("/app/explore")}
                className={`${cat.color} p-4 rounded-2xl flex flex-col items-center gap-2 hover:scale-105 transition`}
              >
                <Icon className="w-8 h-8" />
                <span className="text-sm font-semibold">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* AI Recommendation */}
      <div className="px-6 mt-6">
        <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-4 rounded-2xl flex items-center gap-4">
          <div className="bg-white/30 p-3 rounded-full">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-white font-semibold">AI Recommendation</p>
            <p className="text-sm text-yellow-100">You may need a drafter this semester</p>
          </div>
        </div>
      </div>

      {/* Featured Listings */}
      <div className="px-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-900">Featured Items</h2>
          <button
            onClick={() => navigate("/app/explore")}
            className="text-sm text-blue-600 font-semibold"
          >
            See All
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {featuredListings.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(`/app/item/${item.id}`)}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition"
            >
              <div className="flex gap-4">
                <div className="w-32 h-32 bg-gray-200 flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 p-4 text-left">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    {item.verified && (
                      <BadgeCheck className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-blue-600 font-bold mt-1">{item.price}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{item.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{item.distance}</span>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Earnings Banner */}
      <div className="px-6 mt-6">
        <button
          onClick={() => navigate("/app/earnings")}
          className="w-full bg-green-600 text-white p-4 rounded-2xl flex items-center justify-between"
        >
          <div className="text-left">
            <p className="text-sm text-green-100">Total Earnings</p>
            <p className="text-2xl font-bold">$247.50</p>
          </div>
          <div className="bg-white/20 p-3 rounded-full">
            <TrendingUp className="w-6 h-6" />
          </div>
        </button>
      </div>

      {/* Nearby Students */}
      <div className="px-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-900">Verified Students Nearby</h2>
        </div>
        <div className="space-y-3">
          {nearbyStudents.map((student, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600">
                {student.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-900">{student.name}</h3>
                  <BadgeCheck className="w-4 h-4 text-blue-600" />
                </div>
                <p className="text-sm text-gray-600">{student.college}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold">{student.rating}</span>
                </div>
                <p className="text-xs text-gray-500">{student.items} items</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency Requests */}
      <div className="px-6 mt-6">
        <h2 className="font-bold text-gray-900 mb-4">Urgent Requests</h2>
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <div className="bg-red-500 p-2 rounded-full">
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">Need Calculator ASAP</h3>
              <p className="text-sm text-gray-600 mt-1">Exam in 2 hours • 0.2 km away</p>
            </div>
            <button className="bg-red-600 text-white px-4 py-2 rounded-xl text-sm font-semibold">
              Help
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
