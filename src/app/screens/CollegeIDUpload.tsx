import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { Upload, CheckCircle2, IdCard, AlertCircle } from "lucide-react";

export function CollegeIDUpload() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [idCardFile, setIdCardFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [uploading, setUploading] = useState(false);

  const ALLOWED_TYPES = ["image/jpeg", "image/png", "application/pdf"];
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setError(""); // Clear previous errors

    if (!file) {
      setIdCardFile(null);
      setFileName("");
      return;
    }

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Invalid file type. Please upload JPG, PNG, or PDF.");
      setIdCardFile(null);
      setFileName("");
      return;
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      setError("File size exceeds 5MB limit. Please choose a smaller file.");
      setIdCardFile(null);
      setFileName("");
      return;
    }

    // File is valid
    setIdCardFile(file);
    setFileName(file.name);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleContinue = async () => {
    // STRICT VALIDATION: Check if file actually exists
    if (!idCardFile) {
      setError("Please upload a valid ID card to proceed.");
      return;
    }

    setUploading(true);
    try {
      // TODO: Implement actual file upload to backend
      // const formData = new FormData();
      // formData.append("idCard", idCardFile);
      // const response = await fetch("/api/auth/upload-id", {
      //   method: "POST",
      //   body: formData,
      // });
      // if (!response.ok) {
      //   setError("Failed to upload ID. Please try again.");
      //   setUploading(false);
      //   return;
      // }

      // Simulate upload delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      navigate("/face-verification");
    } catch (err) {
      setError("Failed to upload ID. Please try again.");
      setUploading(false);
    }
  };

  const isReadyToContinue = idCardFile !== null;

  return (
    <div className="flex flex-col min-h-screen bg-white px-6 py-8">
      <div className="flex-1">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
            <IdCard className="w-10 h-10 text-blue-600" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
          Upload College ID
        </h1>
        <p className="text-gray-600 mb-8 text-center">
          Take a clear photo of your student ID card
        </p>

        <div className="space-y-4">
          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.pdf"
            onChange={handleFileSelect}
            className="hidden"
          />

          {/* Upload area */}
          <div
            onClick={handleUploadClick}
            className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition ${
              isReadyToContinue
                ? "border-green-500 bg-green-50"
                : "border-gray-300 hover:border-blue-500 hover:bg-blue-50"
            }`}
          >
            {isReadyToContinue ? (
              <>
                <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <p className="text-green-600 font-semibold">ID Uploaded Successfully!</p>
                <p className="text-sm text-green-600 mt-2">{fileName}</p>
              </>
            ) : (
              <>
                <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Tap to upload ID photo</p>
                <p className="text-sm text-gray-400 mt-2">JPG, PNG or PDF (Max 5MB)</p>
              </>
            )}
          </div>

          {/* Error message */}
          {error && (
            <div className="bg-red-50 border border-red-300 rounded-xl p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Tips section */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <p className="text-sm text-yellow-800">
              <strong>Tips:</strong> Ensure ID is clearly visible, not blurry, and all text is
              readable. This helps verify your student status.
            </p>
          </div>
        </div>
      </div>

      {/* Continue button - STRICTLY DISABLED until file is selected */}
      <button
        onClick={handleContinue}
        disabled={!isReadyToContinue || uploading}
        className={`w-full py-4 rounded-xl font-semibold transition ${
          isReadyToContinue && !uploading
            ? "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
      >
        {uploading ? "Uploading..." : "Continue"}
      </button>
    </div>
  );
}
