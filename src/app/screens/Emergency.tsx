import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, AlertCircle, Clock, MapPin } from "lucide-react";

export function Emergency() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("");

  const categories = [
    "Calculator",
    "Drafter",
    "Laptop",
    "Books",
    "Lab Equipment",
    "Other",
  ];

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/app");
  };

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="bg-red-600 text-white px-6 pt-8 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-white/20 rounded-xl hover:bg-white/30 transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">Emergency Request</h1>
        </div>
        <p className="text-red-100">
          Post an urgent request and nearby students will be notified immediately
        </p>
      </div>

      <div className="px-6 pt-6">
        <form onSubmit={handlePost} className="space-y-5">
          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              What do you need?
            </label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-3 rounded-xl font-semibold text-sm transition ${
                    selectedCategory === cat
                      ? "bg-red-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              placeholder="Example: Need a scientific calculator for exam in 2 hours..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
            />
          </div>

          {/* Urgency */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              How urgent?
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                className="px-4 py-3 bg-red-600 text-white rounded-xl font-semibold text-sm"
              >
                <Clock className="w-5 h-5 mx-auto mb-1" />
                &lt; 1 hour
              </button>
              <button
                type="button"
                className="px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold text-sm"
              >
                <Clock className="w-5 h-5 mx-auto mb-1" />
                1-3 hours
              </button>
              <button
                type="button"
                className="px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold text-sm"
              >
                <Clock className="w-5 h-5 mx-auto mb-1" />
                3+ hours
              </button>
            </div>
          </div>

          {/* Max Distance */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Maximum Distance
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0.1"
                max="5"
                step="0.1"
                defaultValue="1"
                className="flex-1"
              />
              <span className="font-semibold text-gray-900 w-16">1.0 km</span>
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Location
            </label>
            <div className="bg-gray-50 border border-gray-300 rounded-xl p-4 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-gray-900">MIT Student Center</p>
                <p className="text-sm text-gray-600">Building 50, Cambridge</p>
              </div>
            </div>
          </div>

          {/* Warning */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
              <div>
                <p className="font-semibold text-yellow-900 mb-1">Important</p>
                <p className="text-sm text-yellow-800">
                  Emergency requests notify all nearby students. Only use for genuine urgent
                  needs. Misuse may result in account restrictions.
                </p>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-red-600 text-white py-4 rounded-xl font-semibold hover:bg-red-700 transition flex items-center justify-center gap-2"
          >
            <AlertCircle className="w-5 h-5" />
            Post Emergency Request
          </button>
        </form>
      </div>
    </div>
  );
}
