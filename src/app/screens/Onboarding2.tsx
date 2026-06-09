import { useNavigate } from "react-router";
import { DollarSign } from "lucide-react";

export function Onboarding2() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen bg-white">
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <div className="w-64 h-64 bg-green-50 rounded-3xl flex items-center justify-center mb-8">
          <DollarSign className="w-32 h-32 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
          Earn Money from Unused Items
        </h2>
        <p className="text-gray-600 text-center max-w-sm">
          Turn your idle study gear into income. Rent out items you're not using and earn extra cash.
        </p>
      </div>

      <div className="p-6 space-y-3">
        <div className="flex justify-center gap-2 mb-4">
          <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
          <div className="w-8 h-2 bg-blue-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
        </div>
        <button
          onClick={() => navigate("/onboarding-3")}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition"
        >
          Next
        </button>
        <button
          onClick={() => navigate("/login")}
          className="w-full text-gray-600 py-2"
        >
          Skip
        </button>
      </div>
    </div>
  );
}
