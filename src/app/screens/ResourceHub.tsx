import { useNavigate } from "react-router";
import { ArrowLeft, FileText, Download, Star, Eye } from "lucide-react";

export function ResourceHub() {
  const navigate = useNavigate();

  const subjects = [
    "Computer Science",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Engineering",
    "Biology",
  ];

  const resources = [
    {
      id: 1,
      title: "Data Structures & Algorithms Notes",
      subject: "Computer Science",
      type: "Notes",
      pages: 45,
      rating: 4.9,
      downloads: 234,
      uploadedBy: "Sarah Johnson",
    },
    {
      id: 2,
      title: "Calculus 2 - Complete Guide",
      subject: "Mathematics",
      type: "PDF",
      pages: 120,
      rating: 4.8,
      downloads: 189,
      uploadedBy: "Mike Chen",
    },
    {
      id: 3,
      title: "Physics 101 - Previous Year Papers",
      subject: "Physics",
      type: "Papers",
      pages: 32,
      rating: 5.0,
      downloads: 567,
      uploadedBy: "Emma Wilson",
    },
    {
      id: 4,
      title: "Organic Chemistry Lab Manual",
      subject: "Chemistry",
      type: "PDF",
      pages: 78,
      rating: 4.7,
      downloads: 145,
      uploadedBy: "Alex Kumar",
    },
  ];

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white px-6 pt-8 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-white/20 rounded-xl hover:bg-white/30 transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">Resource Hub</h1>
        </div>
        <p className="text-purple-100">
          Access notes, PDFs, and previous year papers shared by students
        </p>
      </div>

      {/* Subject Filter */}
      <div className="px-6 mt-6">
        <h2 className="font-bold text-gray-900 mb-3">Browse by Subject</h2>
        <div className="grid grid-cols-3 gap-2">
          {subjects.map((subject) => (
            <button
              key={subject}
              className="px-4 py-3 bg-purple-50 text-purple-700 rounded-xl text-sm font-semibold hover:bg-purple-100 transition"
            >
              {subject}
            </button>
          ))}
        </div>
      </div>

      {/* Resource Type Tabs */}
      <div className="px-6 mt-6">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-semibold whitespace-nowrap">
            All Resources
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-semibold whitespace-nowrap">
            Notes
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-semibold whitespace-nowrap">
            PDFs
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-semibold whitespace-nowrap">
            Previous Papers
          </button>
        </div>
      </div>

      {/* Resources List */}
      <div className="px-6 mt-4 space-y-3">
        {resources.map((resource) => (
          <div
            key={resource.id}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4"
          >
            <div className="flex gap-4">
              <div className="w-16 h-20 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-8 h-8 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 mb-1">{resource.title}</h3>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full">
                    {resource.subject}
                  </span>
                  <span className="text-xs text-gray-500">{resource.pages} pages</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{resource.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Download className="w-4 h-4" />
                    <span>{resource.downloads}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-1">by {resource.uploadedBy}</p>
              </div>
              <div className="flex flex-col gap-2">
                <button className="bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700 transition">
                  <Eye className="w-5 h-5" />
                </button>
                <button className="bg-gray-100 text-gray-600 p-2 rounded-lg hover:bg-gray-200 transition">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Button */}
      <div className="px-6 mt-6">
        <button className="w-full bg-purple-600 text-white py-4 rounded-xl font-semibold hover:bg-purple-700 transition">
          Upload Your Resources
        </button>
      </div>

      {/* Info */}
      <div className="px-6 mt-4">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> All resources are user-generated. Please verify information
            and cite sources appropriately. Report any copyright violations.
          </p>
        </div>
      </div>
    </div>
  );
}
