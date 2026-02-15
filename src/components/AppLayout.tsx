import React, { useState, useCallback, useRef } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import BottomNav from "./BottomNav";
import Drawer from "./Drawer";
import QuickAddModal from "./QuickAddModal";
import ResetModal from "./ResetModal";
import ImportModal from "./ImportModal";
import { CrescentWatermark, IslamicPattern } from "./Icons";
import { exportAllData, importData, resetAllData, getSettings, saveSettings } from "@/lib/storage";

const AppLayout: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const s = getSettings();
    return s.theme === "dark";
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Apply dark class
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    const s = getSettings();
    s.theme = darkMode ? "dark" : "light";
    saveSettings(s);
  }, [darkMode]);

  const handleExport = useCallback(() => {
    const data = exportAllData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ramadhan-lantern-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setDrawerOpen(false);
  }, []);

  const handleImportClick = useCallback(() => {
    setDrawerOpen(false);
    setImportOpen(true);
  }, []);

  const handleImportFile = useCallback((file: File, mode: "merge" | "replace") => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        importData(data, mode);
        window.location.reload();
      } catch {
        alert("File tidak valid.");
      }
    };
    reader.readAsText(file);
  }, []);

  const handleReset = useCallback(() => {
    resetAllData();
    window.location.reload();
  }, []);

  return (
    <div className="relative min-h-screen max-w-lg mx-auto">
      {/* Decorative watermarks */}
      <CrescentWatermark className="fixed top-20 right-0 w-60 h-60 text-foreground pointer-events-none" />
      <IslamicPattern className="fixed bottom-20 left-0 w-80 h-80 text-foreground pointer-events-none" />

      <Header onMenuOpen={() => setDrawerOpen(true)} />

      <main className="pt-16 pb-20 px-4">
        <Outlet />
      </main>

      <BottomNav onQuickAdd={() => setQuickAddOpen(true)} />

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode(d => !d)}
        onExport={handleExport}
        onImport={handleImportClick}
        onReset={() => { setDrawerOpen(false); setResetOpen(true); }}
      />

      <QuickAddModal open={quickAddOpen} onClose={() => setQuickAddOpen(false)} />
      <ResetModal open={resetOpen} onClose={() => setResetOpen(false)} onConfirm={handleReset} />
      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} onImport={handleImportFile} />
    </div>
  );
};

export default AppLayout;
