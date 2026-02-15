import React, { useState, useMemo } from "react";
import { getRecords, getPrayerCount, isFastingDay, isFullPrayer, isQuranDay, updateDateRecord, createEmptyRecord, type DailyRecord } from "@/lib/storage";
import { FilterIcon, CloseIcon, CheckIcon } from "@/components/Icons";

const prayerNames = ["subuh", "dzuhur", "ashar", "maghrib", "isya"] as const;
const prayerLabels: Record<string, string> = {
  subuh: "Subuh", dzuhur: "Dzuhur", ashar: "Ashar", maghrib: "Maghrib", isya: "Isya"
};

type Filter = "all" | "fasting" | "full_prayer" | "quran";

const History: React.FC = () => {
  const [records, setRecords] = useState(getRecords());
  const [filter, setFilter] = useState<Filter>("all");
  const [editDate, setEditDate] = useState<string | null>(null);
  const [editRecord, setEditRecord] = useState<DailyRecord | null>(null);

  const dates = useMemo(() => {
    let sorted = Object.keys(records).sort().reverse();
    if (filter === "fasting") sorted = sorted.filter(d => isFastingDay(records[d]));
    if (filter === "full_prayer") sorted = sorted.filter(d => isFullPrayer(records[d]));
    if (filter === "quran") sorted = sorted.filter(d => isQuranDay(records[d]));
    return sorted;
  }, [records, filter]);

  const openEdit = (date: string) => {
    setEditDate(date);
    setEditRecord({ ...records[date] });
  };

  const saveEdit = () => {
    if (!editDate || !editRecord) return;
    updateDateRecord(editDate, () => editRecord);
    setRecords(prev => ({ ...prev, [editDate]: editRecord }));
    setEditDate(null);
    setEditRecord(null);
  };

  return (
    <div>
      <h2 className="font-serif text-xl font-bold mb-4">Riwayat Ibadah</h2>

      {/* Filters */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {[
          { key: "all" as Filter, label: "Semua" },
          { key: "fasting" as Filter, label: "Puasa" },
          { key: "full_prayer" as Filter, label: "Sholat Lengkap" },
          { key: "quran" as Filter, label: "Ngaji > 0" },
        ].map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`text-xs font-sans font-semibold px-3 py-1.5 rounded-full whitespace-nowrap transition-colors ${
              filter === f.key ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            }`}
          >{f.label}</button>
        ))}
      </div>

      {dates.length === 0 ? (
        <div className="glass-card p-8 text-center">
          <p className="text-muted-foreground font-sans text-sm">Belum ada data.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {dates.map(date => {
            const r = records[date];
            const pc = getPrayerCount(r);
            const dateObj = new Date(date + "T00:00:00");
            const label = dateObj.toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" });
            return (
              <button
                key={date}
                onClick={() => openEdit(date)}
                className="glass-card p-3 w-full text-left flex items-center justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <p className="font-sans font-bold text-sm">{label}</p>
                  <p className="text-xs text-muted-foreground font-sans">{date}</p>
                </div>
                <div className="flex gap-1.5 flex-wrap justify-end">
                  <span className={`text-[10px] font-sans font-bold px-2 py-0.5 rounded-full ${
                    isFastingDay(r) ? "bg-primary/15 text-primary" : r.fasting.type === "none_uzur" ? "bg-accent/15 text-gold" : "bg-muted text-muted-foreground"
                  }`}>
                    {isFastingDay(r) ? "Puasa" : r.fasting.type === "none_uzur" ? "Uzur" : "Tidak"}
                  </span>
                  <span className={`text-[10px] font-sans font-bold px-2 py-0.5 rounded-full ${
                    pc === 5 ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
                  }`}>
                    Sholat {pc}/5
                  </span>
                  {r.quran.pages > 0 && (
                    <span className="text-[10px] font-sans font-bold px-2 py-0.5 rounded-full bg-accent/15 text-gold">
                      {r.quran.pages} hal
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Detail Editor Modal */}
      {editDate && editRecord && (
        <>
          <div className="fixed inset-0 bg-foreground/30 z-[80] backdrop-blur-sm" onClick={() => setEditDate(null)} />
          <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-popover rounded-t-2xl sm:rounded-2xl shadow-2xl border border-border w-full max-w-lg max-h-[85vh] overflow-y-auto p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-lg font-bold">Edit: {editDate}</h3>
                <button onClick={() => setEditDate(null)} className="p-1 rounded-lg hover:bg-muted"><CloseIcon size={20} /></button>
              </div>

              {/* Fasting */}
              <div className="mb-4">
                <label className="text-xs font-sans font-semibold text-muted-foreground">Puasa</label>
                <div className="flex gap-2 mt-1 flex-wrap">
                  {["ramadhan", "sunnah", "none_uzur", "none_other"].map(t => (
                    <button
                      key={t}
                      onClick={() => setEditRecord({
                        ...editRecord,
                        fasting: { ...editRecord.fasting, type: t as any, isFasting: t === "ramadhan" || t === "sunnah" }
                      })}
                      className={`text-xs px-3 py-1.5 rounded-full font-semibold font-sans ${editRecord.fasting.type === t ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                    >{t}</button>
                  ))}
                </div>
              </div>

              {/* Prayers */}
              <div className="mb-4">
                <label className="text-xs font-sans font-semibold text-muted-foreground">Sholat</label>
                <div className="grid grid-cols-5 gap-2 mt-1">
                  {prayerNames.map(name => (
                    <button
                      key={name}
                      onClick={() => setEditRecord({
                        ...editRecord,
                        prayers: {
                          ...editRecord.prayers,
                          [name]: { done: !editRecord.prayers[name].done, time: !editRecord.prayers[name].done ? "00:00" : "" }
                        }
                      })}
                      className={`flex flex-col items-center gap-0.5 p-2 rounded-lg text-xs font-semibold font-sans ${
                        editRecord.prayers[name].done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {editRecord.prayers[name].done && <CheckIcon size={12} />}
                      {prayerLabels[name]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quran */}
              <div className="mb-4">
                <label className="text-xs font-sans font-semibold text-muted-foreground">Halaman Quran</label>
                <input
                  type="number" min={0}
                  value={editRecord.quran.pages}
                  onChange={e => setEditRecord({ ...editRecord, quran: { ...editRecord.quran, pages: Math.max(0, Number(e.target.value)) } })}
                  className="w-full p-2 mt-1 rounded-lg bg-muted/50 border border-border text-sm font-sans"
                />
              </div>

              {/* Muhasabah */}
              <div className="mb-4 space-y-2">
                <label className="text-xs font-sans font-semibold text-muted-foreground">Muhasabah</label>
                <textarea
                  placeholder="Syukur"
                  value={editRecord.muhasabah.syukur}
                  onChange={e => setEditRecord({ ...editRecord, muhasabah: { ...editRecord.muhasabah, syukur: e.target.value } })}
                  className="w-full p-2 rounded-lg bg-muted/50 border border-border text-sm font-sans resize-none h-14"
                />
                <textarea
                  placeholder="Perbaikan"
                  value={editRecord.muhasabah.perbaikan}
                  onChange={e => setEditRecord({ ...editRecord, muhasabah: { ...editRecord.muhasabah, perbaikan: e.target.value } })}
                  className="w-full p-2 rounded-lg bg-muted/50 border border-border text-sm font-sans resize-none h-14"
                />
              </div>

              <button
                onClick={saveEdit}
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold font-sans"
              >Simpan</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default History;
