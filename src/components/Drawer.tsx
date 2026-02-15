import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  HomeIcon, HistoryIcon, ToolsIcon, UserIcon, CloseIcon,
  MoonIcon, SunIcon, DownloadIcon, UploadIcon, TrashIcon,
  InfoIcon, WhatsAppIcon, StarIcon
} from "./Icons";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
  onExport: () => void;
  onImport: () => void;
  onReset: () => void;
}

const menuItems = [
  { path: "/", label: "Dashboard", Icon: HomeIcon },
  { path: "/history", label: "Riwayat", Icon: HistoryIcon },
  { path: "/tools", label: "Tools", Icon: ToolsIcon },
  { path: "/profile", label: "Profil", Icon: UserIcon },
  { path: "/profile#statistik", label: "Statistik", Icon: StarIcon },
];

const Drawer: React.FC<DrawerProps> = ({ open, onClose, darkMode, onToggleDark, onExport, onImport, onReset }) => {
  const location = useLocation();

  return (
    <>
      {/* Overlay */}
      {open && (
        <div className="fixed inset-0 bg-foreground/30 z-[60] backdrop-blur-sm" onClick={onClose} />
      )}
      {/* Drawer panel */}
      <div
        className={`fixed top-0 right-0 h-full w-72 z-[70] bg-popover shadow-2xl transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-serif text-lg font-bold text-foreground">Menu</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-muted transition-colors" aria-label="Close menu">
            <CloseIcon size={22} />
          </button>
        </div>

        <div className="flex flex-col gap-1 p-3 overflow-y-auto h-[calc(100%-60px)]">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path === "/profile#statistik" && location.pathname === "/profile");
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-sans text-sm font-medium transition-colors ${
                  isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
                }`}
              >
                <item.Icon size={20} />
                {item.label}
              </Link>
            );
          })}

          <div className="h-px bg-border my-2" />

          <button
            onClick={onExport}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-sans text-sm font-medium text-foreground hover:bg-muted transition-colors w-full text-left"
          >
            <DownloadIcon size={20} />
            Export Data
          </button>
          <button
            onClick={onImport}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-sans text-sm font-medium text-foreground hover:bg-muted transition-colors w-full text-left"
          >
            <UploadIcon size={20} />
            Import Data
          </button>

          <div className="h-px bg-border my-2" />

          <button
            onClick={onToggleDark}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-sans text-sm font-medium text-foreground hover:bg-muted transition-colors w-full text-left"
          >
            {darkMode ? <SunIcon size={20} /> : <MoonIcon size={20} />}
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

          <button
            onClick={() => { onReset(); onClose(); }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-sans text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors w-full text-left"
          >
            <TrashIcon size={20} />
            Reset Data
          </button>

          <div className="h-px bg-border my-2" />

          <Link
            to="/about"
            onClick={onClose}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-sans text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            <InfoIcon size={20} />
            Tentang App
          </Link>

          <a
            href="https://whatsapp.com/channel/0029VbBjyjlJ93wa6hwSWa0p"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-sans text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
          >
            <WhatsAppIcon size={20} />
            Join Saluran Developer
          </a>
        </div>
      </div>
    </>
  );
};

export default Drawer;
