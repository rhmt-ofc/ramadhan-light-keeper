import React from "react";
import { LanternIcon, WhatsAppIcon, CheckIcon } from "@/components/Icons";

const features = [
  "Puasa tracker",
  "Sholat checklist (5 waktu + sunnah)",
  "Ngaji tracker (halaman + catatan)",
  "Muhasabah harian",
  "Statistik & grafik",
  "Backup export/import JSON",
  "Offline-first PWA",
  "Dark mode",
];

const About: React.FC = () => {
  return (
    <div className="space-y-4">
      {/* About App */}
      <div className="glass-card p-5">
        <div className="flex items-center gap-3 mb-3">
          <LanternIcon size={36} className="text-primary" />
          <div>
            <h2 className="font-serif text-xl font-bold">Ramadhan Lantern</h2>
            <p className="text-xs text-muted-foreground font-sans">Catatan Ibadah Harian Ramadhan</p>
          </div>
        </div>
        <p className="text-sm font-sans text-muted-foreground leading-relaxed">
          Ramadhan Lantern adalah aplikasi catatan ibadah Ramadhan yang bisa dipakai offline,
          cepat, dan installable seperti aplikasi native. Semua data tersimpan di perangkat kamu.
        </p>
      </div>

      {/* Features */}
      <div className="glass-card p-5">
        <h3 className="font-serif text-base font-bold mb-3">Fitur</h3>
        <div className="space-y-2">
          {features.map(f => (
            <div key={f} className="flex items-center gap-2">
              <CheckIcon size={16} className="text-primary flex-shrink-0" />
              <span className="text-sm font-sans">{f}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Developer Info */}
      <div className="glass-card p-5">
        <h3 className="font-serif text-base font-bold mb-3">Developer</h3>
        <div className="space-y-1.5">
          <p className="text-sm font-sans"><strong>Nama:</strong> Rahmat Dev</p>
          <p className="text-sm font-sans"><strong>Role:</strong> Mobile Web Developer</p>
          <p className="text-sm font-sans"><strong>Email:</strong> —</p>
          <p className="text-sm font-sans"><strong>Website:</strong> —</p>
          <p className="text-sm font-sans"><strong>GitHub:</strong> —</p>
          <p className="text-sm font-sans"><strong>Versi:</strong> v1.0.0</p>
          <p className="text-sm font-sans"><strong>Tahun:</strong> 2026</p>
        </div>
      </div>

      {/* Community */}
      <div className="glass-card p-5">
        <h3 className="font-serif text-base font-bold mb-2">Join Saluran Developer</h3>
        <p className="text-sm font-sans text-muted-foreground mb-4">
          Gabung saluran WhatsApp developer untuk update fitur, laporan bug, dan request improvement.
        </p>
        <a
          href="https://whatsapp.com/channel/0029VbBjyjlJ93wa6hwSWa0p"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl gradient-gold text-primary-foreground font-bold font-sans shadow-glow"
        >
          <WhatsAppIcon size={20} />
          Join Saluran WhatsApp
        </a>
      </div>

      {/* Credits */}
      <div className="glass-card p-5">
        <h3 className="font-serif text-base font-bold mb-2">Credits</h3>
        <p className="text-xs font-sans text-muted-foreground">
          Custom SVG icons • Ramadhan theme assets • Built with React & Tailwind CSS
        </p>
      </div>
    </div>
  );
};

export default About;
