import { useNavigate } from "react-router";
import { Search, BadgeCheck } from "lucide-react";

export function Chat() {
  const navigate = useNavigate();

  const chats = [
    {
      id: 1,
      name: "Sarah Johnson",
      message: "The calculator is available for pickup today!",
      time: "2m ago",
      unread: 2,
      verified: true,
      online: true,
    },
    {
      id: 2,
      name: "Mike Chen",
      message: "Thanks! I'll return it tomorrow.",
      time: "1h ago",
      unread: 0,
      verified: true,
      online: true,
    },
    {
      id: 3,
      name: "Emma Wilson",
      message: "Can you extend the rental for 2 more days?",
      time: "3h ago",
      unread: 1,
      verified: true,
      online: false,
    },
    {
      id: 4,
      name: "Alex Kumar",
      message: "Assignment completed! Check your email.",
      time: "Yesterday",
      unread: 0,
      verified: true,
      online: false,
    },
  ];

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="bg-white px-6 pt-8 pb-4 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Messages</h1>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search conversations..."
            className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="divide-y divide-gray-100">
        {chats.map((chat) => (
          <button
            key={chat.id}
            onClick={() => navigate(`/app/chat/${chat.id}`)}
            className="w-full px-6 py-4 flex items-center gap-4 hover:bg-gray-50 transition"
          >
            <div className="relative">
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white text-xl">
                {chat.name.charAt(0)}
              </div>
              {chat.online && (
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
              )}
            </div>

            <div className="flex-1 min-w-0 text-left">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-gray-900 truncate">{chat.name}</h3>
                {chat.verified && <BadgeCheck className="w-4 h-4 text-blue-600 flex-shrink-0" />}
              </div>
              <p className="text-sm text-gray-600 truncate">{chat.message}</p>
            </div>

            <div className="flex flex-col items-end gap-2">
              <span className="text-xs text-gray-500">{chat.time}</span>
              {chat.unread > 0 && (
                <div className="bg-blue-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {chat.unread}
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
