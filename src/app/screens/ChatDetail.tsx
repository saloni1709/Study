import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Phone, MoreVertical, Send, Mic, BadgeCheck } from "lucide-react";

export function ChatDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [message, setMessage] = useState("");

  const messages = [
    {
      id: 1,
      sender: "other",
      text: "Hi! Is the calculator still available?",
      time: "10:30 AM",
    },
    {
      id: 2,
      sender: "me",
      text: "Yes, it's available! When do you need it?",
      time: "10:32 AM",
    },
    {
      id: 3,
      sender: "other",
      text: "I have an exam tomorrow. Can I pick it up today?",
      time: "10:33 AM",
    },
    {
      id: 4,
      sender: "me",
      text: "Sure! I'm free after 4 PM. We can meet at the Student Center.",
      time: "10:35 AM",
    },
    {
      id: 5,
      sender: "other",
      text: "Perfect! See you at 4:30 PM then. Thanks!",
      time: "10:36 AM",
    },
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      setMessage("");
    }
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-xl transition"
          >
            <ArrowLeft className="w-6 h-6 text-gray-900" />
          </button>

          <div className="flex-1 flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white">
                S
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-gray-900">Sarah Johnson</h2>
                <BadgeCheck className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-xs text-green-600">Online</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-xl transition">
              <Phone className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-xl transition">
              <MoreVertical className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Item Preview */}
      <div className="bg-blue-50 border-b border-blue-100 px-6 py-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=100"
              alt="Calculator"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">Scientific Calculator</p>
            <p className="text-xs text-gray-600">$3/day • Deposit $20</p>
          </div>
          <button className="text-sm text-blue-600 font-semibold">View</button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-gray-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[75%] ${
                msg.sender === "me"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-900"
              } px-4 py-3 rounded-2xl ${
                msg.sender === "me" ? "rounded-br-sm" : "rounded-bl-sm"
              } shadow-sm`}
            >
              <p className="text-sm">{msg.text}</p>
              <p
                className={`text-xs mt-1 ${
                  msg.sender === "me" ? "text-blue-100" : "text-gray-500"
                }`}
              >
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Replies */}
      <div className="px-6 py-2 bg-white border-t border-gray-100">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold whitespace-nowrap">
            👍 Sounds good
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold whitespace-nowrap">
            📍 Share location
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold whitespace-nowrap">
            ⏰ When available?
          </button>
        </div>
      </div>

      {/* Input */}
      <form
        onSubmit={handleSend}
        className="bg-white px-6 py-4 border-t border-gray-100"
      >
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="w-full px-4 py-3 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {message.trim() ? (
            <button
              type="submit"
              className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition"
            >
              <Send className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              className="bg-gray-100 text-gray-600 p-3 rounded-full hover:bg-gray-200 transition"
            >
              <Mic className="w-5 h-5" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
