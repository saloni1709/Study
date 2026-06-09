import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Star,
  MapPin,
  BadgeCheck,
  MessageCircle,
  Heart,
  Share2,
  Shield,
  Package,
  Clock,
} from "lucide-react";

export function ItemDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [liked, setLiked] = useState(false);

  const images = [
    "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=800",
    "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=800",
    "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800",
  ];

  const [currentImage, setCurrentImage] = useState(0);

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="relative">
        <div className="aspect-[4/3] bg-gray-200">
          <img
            src={images[currentImage]}
            alt="Item"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Image Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-2 h-2 rounded-full transition ${
                currentImage === index ? "bg-white w-4" : "bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* Top Actions */}
        <div className="absolute top-4 left-0 right-0 flex items-center justify-between px-4">
          <button
            onClick={() => navigate(-1)}
            className="bg-white/90 backdrop-blur-sm p-2 rounded-full"
          >
            <ArrowLeft className="w-6 h-6 text-gray-900" />
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => setLiked(!liked)}
              className="bg-white/90 backdrop-blur-sm p-2 rounded-full"
            >
              <Heart
                className={`w-6 h-6 ${
                  liked ? "fill-red-500 text-red-500" : "text-gray-900"
                }`}
              />
            </button>
            <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full">
              <Share2 className="w-6 h-6 text-gray-900" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-4">
        {/* Title & Price */}
        <div className="mb-4">
          <div className="flex items-start justify-between mb-2">
            <h1 className="text-2xl font-bold text-gray-900 flex-1">
              Scientific Calculator
            </h1>
            <div className="bg-blue-50 px-3 py-1 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">$3/day</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">4.8</span>
              <span>(24 reviews)</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>0.3 km away</span>
            </div>
          </div>
        </div>

        {/* Deposit & Damage Policy */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <Shield className="w-4 h-4 text-yellow-600" />
              <span className="text-sm font-semibold text-yellow-900">Deposit</span>
            </div>
            <p className="text-xl font-bold text-yellow-600">$20</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <Package className="w-4 h-4 text-green-600" />
              <span className="text-sm font-semibold text-green-900">Available</span>
            </div>
            <p className="text-xl font-bold text-green-600">Now</p>
          </div>
        </div>

        {/* Description */}
        <div className="mb-4">
          <h2 className="font-bold text-gray-900 mb-2">Description</h2>
          <p className="text-gray-600 leading-relaxed">
            Casio FX-991EX scientific calculator in excellent condition. Perfect for
            engineering and science students. All functions working perfectly. Includes
            protective case.
          </p>
        </div>

        {/* Damage Policy */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
          <h3 className="font-semibold text-red-900 mb-2 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Damage Policy
          </h3>
          <ul className="text-sm text-red-800 space-y-1">
            <li>• Minor scratches: No charge</li>
            <li>• Screen damage: $15 from deposit</li>
            <li>• Lost/stolen: Full device cost ($50)</li>
          </ul>
        </div>

        {/* Seller Profile */}
        <div className="bg-gray-50 rounded-2xl p-4 mb-6">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white">
              S
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900">Sarah Johnson</h3>
                <BadgeCheck className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-sm text-gray-600">MIT, Cambridge</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">4.9</span>
              </div>
              <p className="text-xs text-gray-500">12 items</p>
            </div>
          </div>
          <div className="flex gap-2 text-xs text-gray-600">
            <div className="bg-white px-3 py-1 rounded-lg">College ID ✓</div>
            <div className="bg-white px-3 py-1 rounded-lg">Face Verified ✓</div>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 max-w-md mx-auto">
        <div className="flex gap-3">
          <button className="bg-gray-100 text-gray-900 px-6 py-4 rounded-xl font-semibold hover:bg-gray-200 transition">
            <MessageCircle className="w-6 h-6" />
          </button>
          <button
            onClick={() => navigate(`/app/booking/${id}`)}
            className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
