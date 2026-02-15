import React, { useState, useEffect } from "react";
import { CloseIcon, CheckIcon } from "./Icons";
import { getTodayRecord, updateTodayRecord } from "@/lib/storage";

interface QuickAddModalProps {
  open: boolean;
  onClose: () => void;
}

const prayerNames = ["subuh", "dzuhur", "ashar", "maghrib", "isya"] as const;
const prayerLabels: Record<string, string> = {
  subuh: "Subuh", dzuhur: "Dzuhur", ashar: "Ashar", maghrib: "Maghrib", isya: "Isya"
};

const QuickAddModal: React.FC<QuickAddModalProps> = ({ open, onClose }) => {
  const [record, setRecord] = useState(getTodayRecord());

  useEffect(() => {
    if (open) setRecord(getTodayRecord());
  }, [open]);

  const save = (updater: (r: typeof record) => typeof record) => {
    const updated = updateTodayRecord(updater);
    setRecord(updated);
  };

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-foreground/30 z-[80] backdrop-blur-sm" onClick={onClose} />
      <div className="fixed bottom-0 left-0 right-0 z-[90] max-w-lg mx-auto">
        <div className="bg-popover rounded-t-2xl shadow-2xl border border-border p-5 pb-8 animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-lg font-bold">Quick Add</h3>
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-muted"><CloseIcon size={20} /></button>
          </div>

          {/* Puasa toggle */}
          <div className="flex items-center justify-between mb-4 p-3 rounded-lg bg-muted/50">
            <span className="font-sans font-semibold text-sm">Puasa Hari Ini</span>
            <button
              onClick={() => save(r => ({ ...r, fasting: { ...r.fasting, isFasting: !r.fasting.isFasting } }))}
              className={`w-12 h-7 rounded-full transition-colors relative ${record.fasting.isFasting ? "bg-primary" : "bg-border"}`}
            >
              <span className={`absolute top-0.5 w-6 h-6 rounded-full bg-primary-foreground shadow transition-transform ${record.fasting.isFasting ? "translate-x-5" : "translate-x-0.5"}`} />
            </button>
          </div>

          {/* Sholat toggles */}
          <div className="mb-4">
            <span className="font-sans font-semibold text-sm mb-2 block">Sholat Wajib</span>
            <div className="grid grid-cols-5 gap-2">
              {prayerNames.map(name => {
                const done = record.prayers[name].done;
                return (
                  <button
                    key={name}
                    onClick={() => save(r => ({
                      ...r,
                      prayers: {
                        ...r.prayers,
                        [name]: { done: !done, time: !done ? new Date().toTimeString().slice(0, 5) : "" }
                      }
                    }))}
                    className={`flex flex-col items-center gap-1 p-2 rounded-lg text-xs font-semibold transition-colors ${
                      done ? "bg-primary text-primary-foreground" : "bg-muted/50 text-muted-foreground"
                    }`}
                  >
                    {done && <CheckIcon size={14} />}
                    {prayerLabels[name]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quran stepper */}
          <div className="flex items-center justify-between mb-4 p-3 rounded-lg bg-muted/50">
            <span className="font-sans font-semibold text-sm">Halaman Quran</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => save(r => ({ ...r, quran: { ...r.quran, pages: Math.max(0, r.quran.pages - 1) } }))}
                className="w-8 h-8 rounded-full bg-border text-foreground font-bold flex items-center justify-center"
              >−</button>
              <span className="w-8 text-center font-bold font-sans">{record.quran.pages}</span>
              <button
                onClick={() => save(r => ({ ...r, quran: { ...r.quran, pages: r.quran.pages + 1 } }))}
                className="w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center"
              >+</button>
            </div>
          </div>

          {/* Quick note */}
          <textarea
            placeholder="Catatan singkat..."
            value={record.muhasabah.highlight}
            onChange={e => save(r => ({ ...r, muhasabah: { ...r.muhasabah, highlight: e.target.value } }))}
            className="w-full p-3 rounded-lg bg-muted/50 border border-border text-sm font-sans resize-none h-16 placeholder:text-muted-foreground"
          />
        </div>
      </div>
    </>
  );
};

export default QuickAddModal;
