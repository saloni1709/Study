import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Settings,
  BadgeCheck,
  Star,
  Package,
  DollarSign,
  MessageCircle,
  ChevronRight,
  LogOut,
} from "lucide-react";

export function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("listings");

  const tabs = [
    { id: "listings", label: "My Listings" },
    { id: "rentals", label: "Rentals" },
    { id: "earnings", label: "Earnings" },
    { id: "reviews", label: "Reviews" },
  ];

  const myListings = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=200",
      title: "Scientific Calculator",
      price: "$3/day",
      status: "Active",
      views: 45,
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1530878955558-a6c31b9c97f3?w=200",
      title: "Engineering Drafter",
      price: "$2/day",
      status: "Rented",
      views: 28,
    },
  ];

  const reviews = [
    {
      id: 1,
      name: "Mike Chen",
      rating: 5,
      comment: "Great item, well maintained! Quick response too.",
      date: "2 days ago",
    },
    {
      id: 2,
      name: "Emma Wilson",
      rating: 5,
      comment: "Perfect condition. Very helpful seller.",
      date: "1 week ago",
    },
  ];

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white px-6 pt-8 pb-24 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Profile</h1>
          <button className="bg-white/20 p-2 rounded-full">
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="px-6 -mt-16">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white text-3xl">
              J
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-bold text-gray-900">John Doe</h2>
                <BadgeCheck className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-gray-600">MIT, Cambridge</p>
              <p className="text-sm text-gray-500">Member since Jan 2026</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <p className="font-bold text-gray-900">4.9</p>
              </div>
              <p className="text-xs text-gray-500">Rating</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-gray-900 mb-1">24</p>
              <p className="text-xs text-gray-500">Reviews</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-gray-900 mb-1">12</p>
              <p className="text-xs text-gray-500">Items</p>
            </div>
          </div>

          {/* Verification Badges */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-2">
              <BadgeCheck className="w-5 h-5 text-green-600" />
              <span className="text-sm font-semibold text-green-900">College ID</span>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-2">
              <BadgeCheck className="w-5 h-5 text-green-600" />
              <span className="text-sm font-semibold text-green-900">Face Verified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mt-6">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate("/app/earnings")}
            className="bg-green-600 text-white p-4 rounded-xl flex items-center justify-between"
          >
            <div className="text-left">
              <p className="text-sm text-green-100">Earnings</p>
              <p className="text-xl font-bold">$247.50</p>
            </div>
            <DollarSign className="w-8 h-8" />
          </button>
          <button className="bg-blue-600 text-white p-4 rounded-xl flex items-center justify-between">
            <div className="text-left">
              <p className="text-sm text-blue-100">Active Rentals</p>
              <p className="text-xl font-bold">3</p>
            </div>
            <Package className="w-8 h-8" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 mt-6">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide border-b border-gray-100">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-6 mt-4">
        {activeTab === "listings" && (
          <div className="space-y-3">
            {myListings.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center gap-4"
              >
                <div className="w-20 h-20 bg-gray-200 rounded-xl overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-blue-600 font-bold">{item.price}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        item.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {item.status}
                    </span>
                    <span className="text-xs text-gray-500">{item.views} views</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            ))}
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{review.name}</h4>
                      <div className="flex items-center gap-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-3 h-3 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{review.date}</span>
                </div>
                <p className="text-gray-600 text-sm">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Menu Items */}
      <div className="px-6 mt-6 space-y-2">
        <button className="w-full bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex items-center justify-between hover:bg-gray-50 transition">
          <span className="font-semibold text-gray-900">Edit Profile</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
        <button className="w-full bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex items-center justify-between hover:bg-gray-50 transition">
          <span className="font-semibold text-gray-900">Payment Methods</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
        <button className="w-full bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex items-center justify-between hover:bg-gray-50 transition">
          <span className="font-semibold text-gray-900">Help & Support</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
        <button className="w-full bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-2 justify-center hover:bg-red-100 transition">
          <LogOut className="w-5 h-5 text-red-600" />
          <span className="font-semibold text-red-600">Logout</span>
        </button>
      </div>
    </div>
  );
}
