import { useNavigate } from "react-router";
import { ArrowLeft, FileText, FlaskConical, BookOpen, Star, Clock, MessageCircle } from "lucide-react";

export function Services() {
  const navigate = useNavigate();

  const services = [
    {
      id: 1,
      name: "Sarah Johnson",
      service: "Assignment Writing",
      subject: "Computer Science",
      price: "$20-50",
      pages: "5-10 pages",
      rating: 5.0,
      reviews: 45,
      deadline: "24 hours",
      icon: FileText,
    },
    {
      id: 2,
      name: "Mike Chen",
      service: "Lab Work",
      subject: "Chemistry",
      price: "$30-60",
      pages: "Per experiment",
      rating: 4.9,
      reviews: 32,
      deadline: "2-3 days",
      icon: FlaskConical,
    },
    {
      id: 3,
      name: "Emma Wilson",
      service: "Logbook Writing",
      subject: "Engineering",
      price: "$15-35",
      pages: "Per session",
      rating: 4.8,
      reviews: 28,
      deadline: "1-2 days",
      icon: BookOpen,
    },
    {
      id: 4,
      name: "Alex Kumar",
      service: "Assignment Writing",
      subject: "Mathematics",
      price: "$25-55",
      pages: "5-15 pages",
      rating: 5.0,
      reviews: 51,
      deadline: "24-48 hours",
      icon: FileText,
    },
  ];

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
          <h1 className="text-2xl font-bold text-gray-900">Academic Services</h1>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold whitespace-nowrap">
            All Services
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-semibold whitespace-nowrap">
            Assignments
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-semibold whitespace-nowrap">
            Lab Work
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-semibold whitespace-nowrap">
            Logbooks
          </button>
        </div>
      </div>

      {/* Services List */}
      <div className="px-6 pt-4 space-y-4">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4"
            >
              <div className="flex gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900">{service.service}</h3>
                  <p className="text-sm text-gray-600 mb-1">by {service.name}</p>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold">{service.rating}</span>
                      <span className="text-xs text-gray-500">({service.reviews})</span>
                    </div>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-sm text-gray-600">{service.subject}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <FileText className="w-4 h-4" />
                      <span>{service.pages}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{service.deadline}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right flex flex-col justify-between">
                  <p className="font-bold text-blue-600">{service.price}</p>
                  <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition">
                    <MessageCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Banner */}
      <div className="px-6 mt-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> All academic services must follow your college's academic
            integrity policies. Use these services responsibly and ethically.
          </p>
        </div>
      </div>
    </div>
  );
}
