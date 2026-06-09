import { useState } from "react";
import { useNavigate } from "react-router";
import { Camera, CheckCircle2, ScanFace } from "lucide-react";

export function FaceVerification() {
  const navigate = useNavigate();
  const [verified, setVerified] = useState(false);

  const handleVerify = () => {
    setVerified(true);
    setTimeout(() => {
      navigate("/app");
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white px-6 py-8">
      <div className="flex-1">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
            <ScanFace className="w-10 h-10 text-blue-600" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
          Face Verification
        </h1>
        <p className="text-gray-600 mb-8 text-center">
          Let's verify your identity for safety
        </p>

        <div className="space-y-4">
          <div
            className={`border-2 rounded-2xl p-8 text-center transition ${
              verified
                ? "border-green-500 bg-green-50"
                : "border-gray-300 bg-gray-50"
            }`}
          >
            {verified ? (
              <>
                <CheckCircle2 className="w-24 h-24 text-green-600 mx-auto mb-4 animate-bounce" />
                <p className="text-green-600 font-semibold text-xl">Verified Successfully!</p>
                <p className="text-gray-600 mt-2">Redirecting to your dashboard...</p>
              </>
            ) : (
              <>
                <div className="w-48 h-48 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
                  <Camera className="w-24 h-24 text-gray-400" />
                </div>
                <p className="text-gray-600">Position your face in the frame</p>
              </>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-800">
              <strong>Security:</strong> Your face data is encrypted and only used for
              verification. We never share it with third parties.
            </p>
          </div>
        </div>
      </div>

      {!verified && (
        <button
          onClick={handleVerify}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition"
        >
          Start Verification
        </button>
      )}
    </div>
  );
}
