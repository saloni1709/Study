import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Calendar, MapPin, Package, Shield, Truck, Home as HomeIcon } from "lucide-react";

export function Booking() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [startDate, setStartDate] = useState("2026-04-21");
  const [endDate, setEndDate] = useState("2026-04-25");
  const [deliveryMethod, setDeliveryMethod] = useState<"pickup" | "delivery">("pickup");

  const days = Math.ceil(
    (new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24)
  );
  const pricePerDay = 3;
  const deposit = 20;
  const deliveryFee = deliveryMethod === "delivery" ? 5 : 0;
  const total = days * pricePerDay + deposit + deliveryFee;

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="bg-white px-6 pt-8 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-xl transition"
          >
            <ArrowLeft className="w-6 h-6 text-gray-900" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Book Item</h1>
        </div>
      </div>

      <div className="px-6 pt-4">
        {/* Item Summary */}
        <div className="bg-gray-50 rounded-2xl p-4 mb-6">
          <div className="flex gap-4">
            <div className="w-20 h-20 bg-gray-200 rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=200"
                alt="Calculator"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Scientific Calculator</h3>
              <p className="text-sm text-gray-600">by Sarah Johnson</p>
              <p className="text-blue-600 font-bold mt-1">${pricePerDay}/day</p>
            </div>
          </div>
        </div>

        {/* Date Selection */}
        <div className="mb-6">
          <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            Select Dates
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mt-3">
            <p className="text-sm text-blue-800">
              Total rental period: <strong>{days} days</strong>
            </p>
          </div>
        </div>

        {/* Delivery Method */}
        <div className="mb-6">
          <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-600" />
            Delivery Method
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setDeliveryMethod("pickup")}
              className={`p-4 rounded-xl border-2 transition ${
                deliveryMethod === "pickup"
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 bg-white"
              }`}
            >
              <HomeIcon
                className={`w-8 h-8 mx-auto mb-2 ${
                  deliveryMethod === "pickup" ? "text-blue-600" : "text-gray-400"
                }`}
              />
              <p className="font-semibold text-sm">Self Pickup</p>
              <p className="text-xs text-gray-500 mt-1">Free</p>
            </button>
            <button
              onClick={() => setDeliveryMethod("delivery")}
              className={`p-4 rounded-xl border-2 transition ${
                deliveryMethod === "delivery"
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 bg-white"
              }`}
            >
              <Truck
                className={`w-8 h-8 mx-auto mb-2 ${
                  deliveryMethod === "delivery" ? "text-blue-600" : "text-gray-400"
                }`}
              />
              <p className="font-semibold text-sm">Delivery</p>
              <p className="text-xs text-gray-500 mt-1">$5</p>
            </button>
          </div>
        </div>

        {/* Location */}
        <div className="mb-6">
          <div className="bg-gray-50 rounded-xl p-4 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-gray-900">Pickup Location</p>
              <p className="text-sm text-gray-600 mt-1">
                MIT Student Center, Building 50
                <br />
                0.3 km from your location
              </p>
            </div>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="mb-6">
          <h2 className="font-bold text-gray-900 mb-3">Price Breakdown</h2>
          <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>
                Rental ({days} days × ${pricePerDay})
              </span>
              <span className="font-semibold">${days * pricePerDay}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span className="flex items-center gap-2">
                Deposit
                <Shield className="w-4 h-4 text-yellow-600" />
              </span>
              <span className="font-semibold">${deposit}</span>
            </div>
            {deliveryFee > 0 && (
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span className="font-semibold">${deliveryFee}</span>
              </div>
            )}
            <div className="border-t border-gray-200 pt-3 flex justify-between text-gray-900">
              <span className="font-bold">Total</span>
              <span className="font-bold text-xl text-blue-600">${total}</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            *Deposit will be refunded after return
          </p>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 max-w-md mx-auto">
        <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition">
          Confirm Booking - ${total}
        </button>
      </div>
    </div>
  );
}
