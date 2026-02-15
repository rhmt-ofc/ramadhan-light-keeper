import React from "react";
import { useLocation, Link } from "react-router-dom";
import { HomeIcon, HistoryIcon, ToolsIcon, UserIcon, PlusIcon } from "./Icons";

interface BottomNavProps {
  onQuickAdd: () => void;
}

const navItems = [
  { path: "/", label: "Dashboard", Icon: HomeIcon },
  { path: "/history", label: "Riwayat", Icon: HistoryIcon },
  { path: "__plus__", label: "Tambah", Icon: PlusIcon },
  { path: "/tools", label: "Tools", Icon: ToolsIcon },
  { path: "/profile", label: "Profil", Icon: UserIcon },
];

const BottomNav: React.FC<BottomNavProps> = ({ onQuickAdd }) => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-nav border-t safe-area-bottom">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {navItems.map((item) => {
          if (item.path === "__plus__") {
            return (
              <button
                key="plus"
                onClick={onQuickAdd}
                className="relative -mt-6 w-14 h-14 rounded-full gradient-gold shadow-glow flex items-center justify-center text-primary-foreground active:scale-95 transition-transform"
                aria-label="Quick Add"
              >
                <PlusIcon size={28} className="text-primary-foreground" />
              </button>
            );
          }
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <item.Icon size={22} className={isActive ? "text-primary" : ""} />
              <span className="text-[10px] font-semibold font-sans">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
