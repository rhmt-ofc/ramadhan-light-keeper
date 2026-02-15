import React from "react";
import { LanternIcon, MenuIcon } from "./Icons";

interface HeaderProps {
  onMenuOpen: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuOpen }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav border-b">
      <div className="flex items-center justify-between h-14 px-4 max-w-lg mx-auto">
        <div className="flex items-center gap-2">
          <LanternIcon size={30} className="text-primary animate-float" />
          <h1 className="font-serif text-lg font-bold text-foreground tracking-tight">
            Ramadhan Lantern
          </h1>
        </div>
        <button
          onClick={onMenuOpen}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
          aria-label="Open menu"
        >
          <MenuIcon size={24} className="text-foreground" />
        </button>
      </div>
    </header>
  );
};

export default Header;
