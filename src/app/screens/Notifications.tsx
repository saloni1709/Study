import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Package,
  MessageCircle,
  DollarSign,
  AlertCircle,
  Calendar,
  Star,
} from "lucide-react";

export function Notifications() {
  const navigate = useNavigate();

  const notifications = [
    {
      id: 1,
      type: "booking",
      icon: Package,
      color: "bg-blue-100 text-blue-600",
      title: "New Booking Request",
      message: "Mike Chen wants to rent your Scientific Calculator",
      time: "5 minutes ago",
      unread: true,
    },
    {
      id: 2,
      type: "message",
      icon: MessageCircle,
      color: "bg-green-100 text-green-600",
      title: "New Message",
      message: "Sarah: 'Thanks! I'll pick it up at 4 PM'",
      time: "15 minutes ago",
      unread: true,
    },
    {
      id: 3,
      type: "payment",
      icon: DollarSign,
      color: "bg-yellow-100 text-yellow-600",
      title: "Payment Received",
      message: "You earned $30 from MacBook Pro rental",
      time: "1 hour ago",
      unread: false,
    },
    {
      id: 4,
      type: "emergency",
      icon: AlertCircle,
      color: "bg-red-100 text-red-600",
      title: "Emergency Request Nearby",
      message: "Student needs calculator urgently - 0.2 km away",
      time: "2 hours ago",
      unread: false,
    },
    {
      id: 5,
      type: "reminder",
      icon: Calendar,
      color: "bg-purple-100 text-purple-600",
      title: "Return Reminder",
      message: "Drafter rental ends tomorrow. Confirm return?",
      time: "3 hours ago",
      unread: false,
    },
    {
      id: 6,
      type: "review",
      icon: Star,
      color: "bg-yellow-100 text-yellow-600",
      title: "New Review",
      message: "Emma Wilson gave you 5 stars!",
      time: "5 hours ago",
      unread: false,
    },
    {
      id: 7,
      type: "payment",
      icon: DollarSign,
      color: "bg-yellow-100 text-yellow-600",
      title: "Deposit Refunded",
      message: "$20 deposit has been refunded to your account",
      time: "Yesterday",
      unread: false,
    },
    {
      id: 8,
      type: "booking",
      icon: Package,
      color: "bg-blue-100 text-blue-600",
      title: "Booking Confirmed",
      message: "Your booking for Engineering Drafter is confirmed",
      time: "Yesterday",
      unread: false,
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
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold whitespace-nowrap">
            All
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-semibold whitespace-nowrap">
            Bookings
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-semibold whitespace-nowrap">
            Messages
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-semibold whitespace-nowrap">
            Payments
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-semibold whitespace-nowrap">
            Emergency
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="divide-y divide-gray-100">
        {notifications.map((notification) => {
          const Icon = notification.icon;
          return (
            <button
              key={notification.id}
              className={`w-full px-6 py-4 flex items-start gap-4 hover:bg-gray-50 transition ${
                notification.unread ? "bg-blue-50/30" : ""
              }`}
            >
              <div className={`${notification.color} p-3 rounded-full flex-shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 text-left min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <h3
                    className={`font-semibold text-gray-900 ${
                      notification.unread ? "font-bold" : ""
                    }`}
                  >
                    {notification.title}
                  </h3>
                  {notification.unread && (
                    <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 ml-2 mt-1.5"></div>
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-1">{notification.message}</p>
                <p className="text-xs text-gray-500">{notification.time}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mark All as Read */}
      <div className="px-6 mt-4">
        <button className="w-full py-3 text-blue-600 font-semibold hover:bg-blue-50 rounded-xl transition">
          Mark All as Read
        </button>
      </div>
    </div>
  );
}
