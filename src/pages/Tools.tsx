import React from "react";
import { ToolsIcon } from "@/components/Icons";

const Tools: React.FC = () => {
  const features = [
    { name: "Jadwal Sholat", desc: "Lihat waktu sholat berdasarkan lokasi" },
    { name: "Imsakiyah", desc: "Jadwal imsak dan berbuka puasa" },
    { name: "Lokasi", desc: "Preview lokasi dari pengaturan" },
  ];

  return (
    <div>
      <h2 className="font-serif text-xl font-bold mb-4">Tools</h2>
      <div className="space-y-3">
        {features.map(f => (
          <div key={f.name} className="glass-card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <ToolsIcon size={20} className="text-muted-foreground" />
            </div>
            <div className="flex-1">
              <p className="font-sans font-bold text-sm">{f.name}</p>
              <p className="text-xs text-muted-foreground font-sans">{f.desc}</p>
            </div>
            <span className="text-[10px] font-sans font-bold px-2 py-1 rounded-full bg-accent/15 text-gold">Coming Soon</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tools;
