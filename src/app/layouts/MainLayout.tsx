import { Outlet, useNavigate, useLocation } from "react-router";
import { Home, Search, PlusCircle, MessageCircle, User } from "lucide-react";

export function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: "Home", path: "/app" },
    { icon: Search, label: "Explore", path: "/app/explore" },
    { icon: PlusCircle, label: "Post", path: "/app/post", highlight: true },
    { icon: MessageCircle, label: "Chat", path: "/app/chat" },
    { icon: User, label: "Profile", path: "/app/profile" },
  ];

  const isActive = (path: string) => {
    if (path === "/app") {
      return location.pathname === "/app";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 max-w-md mx-auto">
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 pb-safe">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
                  item.highlight
                    ? "bg-blue-600 text-white scale-110 -mt-4 shadow-lg"
                    : active
                    ? "text-blue-600"
                    : "text-gray-400"
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs mt-1">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
