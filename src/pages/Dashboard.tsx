import React, { useState, useEffect, useCallback } from "react";
import { getTodayRecord, updateTodayRecord, getProfile, getPrayerCount, type DailyRecord } from "@/lib/storage";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon, BookIcon } from "@/components/Icons";

const prayerNames = ["subuh", "dzuhur", "ashar", "maghrib", "isya"] as const;
const prayerLabels: Record<string, string> = {
  subuh: "Subuh", dzuhur: "Dzuhur", ashar: "Ashar", maghrib: "Maghrib", isya: "Isya"
};
const fastingTypes = [
  { value: "ramadhan", label: "Ramadhan" },
  { value: "sunnah", label: "Sunnah" },
  { value: "none_uzur", label: "Tidak (Uzur)" },
  { value: "none_other", label: "Tidak (Lainnya)" },
] as const;

const Dashboard: React.FC = () => {
  const [record, setRecord] = useState<DailyRecord>(getTodayRecord());
  const [profile] = useState(getProfile());
  const [sunnahOpen, setSunnahOpen] = useState(false);
  const [muhasabahOpen, setMuhasabahOpen] = useState(false);

  const save = useCallback((updater: (r: DailyRecord) => DailyRecord) => {
    const updated = updateTodayRecord(updater);
    setRecord({ ...updated });
  }, []);

  const prayerCount = getPrayerCount(record);
  const today = new Date();
  const dateStr = today.toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="space-y-4">
      {/* Welcome Card */}
      <div className="glass-card p-4">
        <h2 className="font-serif text-xl font-bold">Assalamu'alaikum, {profile.name}!</h2>
        <p className="text-sm text-muted-foreground font-sans mt-1">{dateStr}</p>
        <div className="flex gap-3 mt-3">
          <span className={`text-xs font-sans font-semibold px-2 py-1 rounded-full ${record.fasting.isFasting ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"}`}>
            {record.fasting.isFasting ? "Puasa ✓" : "Tidak Puasa"}
          </span>
          <span className="text-xs font-sans font-semibold px-2 py-1 rounded-full bg-primary/15 text-primary">
            Sholat {prayerCount}/5
          </span>
          <span className="text-xs font-sans font-semibold px-2 py-1 rounded-full bg-accent/15 text-gold">
            Ngaji {record.quran.pages} hal
          </span>
        </div>
      </div>

      {/* Fasting Card */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-serif text-base font-bold">Puasa</h3>
          <button
            onClick={() => save(r => ({ ...r, fasting: { ...r.fasting, isFasting: !r.fasting.isFasting } }))}
            className={`w-12 h-7 rounded-full transition-colors relative ${record.fasting.isFasting ? "bg-primary" : "bg-border"}`}
          >
            <span className={`absolute top-0.5 w-6 h-6 rounded-full bg-primary-foreground shadow transition-transform ${record.fasting.isFasting ? "translate-x-5" : "translate-x-0.5"}`} />
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mb-2">
          {fastingTypes.map(t => (
            <button
              key={t.value}
              onClick={() => save(r => ({
                ...r,
                fasting: { ...r.fasting, type: t.value, isFasting: t.value === "ramadhan" || t.value === "sunnah" ? true : false }
              }))}
              className={`text-xs font-sans font-semibold px-3 py-1.5 rounded-full transition-colors ${
                record.fasting.type === t.value ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >{t.label}</button>
          ))}
        </div>
        {(!record.fasting.isFasting) && (
          <input
            placeholder="Alasan (opsional)"
            value={record.fasting.reason}
            onChange={e => save(r => ({ ...r, fasting: { ...r.fasting, reason: e.target.value } }))}
            className="w-full p-2 rounded-lg bg-muted/50 border border-border text-sm font-sans mt-2"
          />
        )}
      </div>

      {/* Prayer Checklist */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-serif text-base font-bold">Sholat Wajib</h3>
          {prayerCount === 5 && (
            <span className="text-xs font-sans font-bold px-2 py-1 rounded-full bg-accent text-accent-foreground">Lengkap ✓</span>
          )}
        </div>
        {/* Progress bar */}
        <div className="w-full h-2 rounded-full bg-muted mb-3">
          <div className="h-2 rounded-full bg-primary transition-all" style={{ width: `${(prayerCount / 5) * 100}%` }} />
        </div>
        <div className="grid grid-cols-5 gap-2 mb-3">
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
                className={`flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-semibold font-sans transition-all ${
                  done ? "bg-primary text-primary-foreground shadow-md" : "bg-muted/50 text-muted-foreground"
                }`}
              >
                {done ? <CheckIcon size={16} /> : <div className="w-4 h-4 rounded-full border-2 border-current" />}
                <span>{prayerLabels[name]}</span>
                {done && record.prayers[name].time && (
                  <span className="text-[9px] opacity-70">{record.prayers[name].time}</span>
                )}
              </button>
            );
          })}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => save(r => {
              const prayers = { ...r.prayers };
              const now = new Date().toTimeString().slice(0, 5);
              for (const n of prayerNames) prayers[n] = { done: true, time: now };
              return { ...r, prayers };
            })}
            className="flex-1 py-2 rounded-lg bg-primary/10 text-primary text-xs font-semibold font-sans"
          >Tandai Semua</button>
          <button
            onClick={() => save(r => {
              const prayers = { ...r.prayers };
              for (const n of prayerNames) prayers[n] = { done: false, time: "" };
              return { ...r, prayers };
            })}
            className="flex-1 py-2 rounded-lg bg-muted text-muted-foreground text-xs font-semibold font-sans"
          >Reset</button>
        </div>
      </div>

      {/* Sunnah Section */}
      <div className="glass-card p-4">
        <button onClick={() => setSunnahOpen(!sunnahOpen)} className="flex items-center justify-between w-full">
          <h3 className="font-serif text-base font-bold">Sunnah</h3>
          {sunnahOpen ? <ChevronUpIcon size={20} /> : <ChevronDownIcon size={20} />}
        </button>
        {sunnahOpen && (
          <div className="mt-3 space-y-3">
            {/* Tarawih */}
            <div className="flex items-center justify-between">
              <span className="font-sans text-sm font-medium">Tarawih</span>
              <div className="flex items-center gap-2">
                <select
                  value={record.sunnah.tarawih.rakaat}
                  onChange={e => save(r => ({ ...r, sunnah: { ...r.sunnah, tarawih: { ...r.sunnah.tarawih, rakaat: Number(e.target.value) } } }))}
                  className="text-xs px-2 py-1 rounded bg-muted border border-border font-sans"
                >
                  <option value={8}>8 rakaat</option>
                  <option value={20}>20 rakaat</option>
                  <option value={4}>4 rakaat</option>
                </select>
                <button
                  onClick={() => save(r => ({ ...r, sunnah: { ...r.sunnah, tarawih: { ...r.sunnah.tarawih, done: !r.sunnah.tarawih.done } } }))}
                  className={`w-10 h-6 rounded-full transition-colors relative ${record.sunnah.tarawih.done ? "bg-primary" : "bg-border"}`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-primary-foreground shadow transition-transform ${record.sunnah.tarawih.done ? "translate-x-4" : "translate-x-0.5"}`} />
                </button>
              </div>
            </div>
            {/* Witir */}
            <div className="flex items-center justify-between">
              <span className="font-sans text-sm font-medium">Witir</span>
              <div className="flex items-center gap-2">
                <select
                  value={record.sunnah.witir.rakaat}
                  onChange={e => save(r => ({ ...r, sunnah: { ...r.sunnah, witir: { ...r.sunnah.witir, rakaat: Number(e.target.value) } } }))}
                  className="text-xs px-2 py-1 rounded bg-muted border border-border font-sans"
                >
                  <option value={1}>1 rakaat</option>
                  <option value={3}>3 rakaat</option>
                </select>
                <button
                  onClick={() => save(r => ({ ...r, sunnah: { ...r.sunnah, witir: { ...r.sunnah.witir, done: !r.sunnah.witir.done } } }))}
                  className={`w-10 h-6 rounded-full transition-colors relative ${record.sunnah.witir.done ? "bg-primary" : "bg-border"}`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-primary-foreground shadow transition-transform ${record.sunnah.witir.done ? "translate-x-4" : "translate-x-0.5"}`} />
                </button>
              </div>
            </div>
            {/* Dhuha */}
            <div className="flex items-center justify-between">
              <span className="font-sans text-sm font-medium">Dhuha</span>
              <button
                onClick={() => save(r => ({ ...r, sunnah: { ...r.sunnah, dhuha: { done: !r.sunnah.dhuha.done } } }))}
                className={`w-10 h-6 rounded-full transition-colors relative ${record.sunnah.dhuha.done ? "bg-primary" : "bg-border"}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-primary-foreground shadow transition-transform ${record.sunnah.dhuha.done ? "translate-x-4" : "translate-x-0.5"}`} />
              </button>
            </div>
            {/* Tahajud */}
            <div className="flex items-center justify-between">
              <span className="font-sans text-sm font-medium">Tahajud</span>
              <button
                onClick={() => save(r => ({ ...r, sunnah: { ...r.sunnah, tahajud: { done: !r.sunnah.tahajud.done } } }))}
                className={`w-10 h-6 rounded-full transition-colors relative ${record.sunnah.tahajud.done ? "bg-primary" : "bg-border"}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-primary-foreground shadow transition-transform ${record.sunnah.tahajud.done ? "translate-x-4" : "translate-x-0.5"}`} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Quran Card */}
      <div className="glass-card p-4">
        <div className="flex items-center gap-2 mb-3">
          <BookIcon size={20} className="text-gold" />
          <h3 className="font-serif text-base font-bold">Al-Quran</h3>
        </div>
        <div className="flex items-center justify-between mb-3">
          <span className="font-sans text-sm text-muted-foreground">Halaman hari ini</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => save(r => ({ ...r, quran: { ...r.quran, pages: Math.max(0, r.quran.pages - 1) } }))}
              className="w-8 h-8 rounded-full bg-border text-foreground font-bold flex items-center justify-center font-sans"
            >−</button>
            <span className="w-10 text-center font-bold font-sans text-lg">{record.quran.pages}</span>
            <button
              onClick={() => save(r => ({ ...r, quran: { ...r.quran, pages: r.quran.pages + 1 } }))}
              className="w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center font-sans"
            >+</button>
          </div>
        </div>
        <div className="flex gap-2 mb-3">
          {[1, 2, 5].map(n => (
            <button
              key={n}
              onClick={() => save(r => ({ ...r, quran: { ...r.quran, pages: r.quran.pages + n } }))}
              className="flex-1 py-1.5 rounded-lg bg-accent/15 text-gold text-xs font-bold font-sans"
            >+{n}</button>
          ))}
        </div>
        <input
          placeholder="Referensi (Surah/Juz/Ayat)"
          value={record.quran.reference}
          onChange={e => save(r => ({ ...r, quran: { ...r.quran, reference: e.target.value } }))}
          className="w-full p-2 rounded-lg bg-muted/50 border border-border text-sm font-sans mb-2"
        />
        <textarea
          placeholder="Catatan ngaji..."
          value={record.quran.note}
          onChange={e => save(r => ({ ...r, quran: { ...r.quran, note: e.target.value } }))}
          className="w-full p-2 rounded-lg bg-muted/50 border border-border text-sm font-sans resize-none h-16"
        />
      </div>

      {/* Muhasabah */}
      <div className="glass-card p-4">
        <button onClick={() => setMuhasabahOpen(!muhasabahOpen)} className="flex items-center justify-between w-full">
          <h3 className="font-serif text-base font-bold">Muhasabah</h3>
          {muhasabahOpen ? <ChevronUpIcon size={20} /> : <ChevronDownIcon size={20} />}
        </button>
        {muhasabahOpen && (
          <div className="mt-3 space-y-3">
            <div>
              <label className="text-xs font-sans font-semibold text-muted-foreground">Syukur hari ini</label>
              <textarea
                value={record.muhasabah.syukur}
                onChange={e => save(r => ({ ...r, muhasabah: { ...r.muhasabah, syukur: e.target.value } }))}
                className="w-full p-2 mt-1 rounded-lg bg-muted/50 border border-border text-sm font-sans resize-none h-16"
              />
            </div>
            <div>
              <label className="text-xs font-sans font-semibold text-muted-foreground">Perbaikan besok</label>
              <textarea
                value={record.muhasabah.perbaikan}
                onChange={e => save(r => ({ ...r, muhasabah: { ...r.muhasabah, perbaikan: e.target.value } }))}
                className="w-full p-2 mt-1 rounded-lg bg-muted/50 border border-border text-sm font-sans resize-none h-16"
              />
            </div>
            <div>
              <label className="text-xs font-sans font-semibold text-muted-foreground">Highlight hari ini</label>
              <textarea
                value={record.muhasabah.highlight}
                onChange={e => save(r => ({ ...r, muhasabah: { ...r.muhasabah, highlight: e.target.value } }))}
                className="w-full p-2 mt-1 rounded-lg bg-muted/50 border border-border text-sm font-sans resize-none h-16"
              />
            </div>
          </div>
        )}
      </div>

      {/* Mood/Energy */}
      <div className="glass-card p-4">
        <h3 className="font-serif text-base font-bold mb-3">Mood & Energi</h3>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-sans mb-1">
              <span className="text-muted-foreground">Mood</span>
              <span className="font-bold">{record.mood.mood}/5</span>
            </div>
            <input
              type="range" min={1} max={5} value={record.mood.mood}
              onChange={e => save(r => ({ ...r, mood: { ...r.mood, mood: Number(e.target.value) } }))}
              className="w-full accent-primary"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-sans mb-1">
              <span className="text-muted-foreground">Energi</span>
              <span className="font-bold">{record.mood.energy}/5</span>
            </div>
            <input
              type="range" min={1} max={5} value={record.mood.energy}
              onChange={e => save(r => ({ ...r, mood: { ...r.mood, energy: Number(e.target.value) } }))}
              className="w-full accent-primary"
            />
          </div>
          <input
            placeholder="Catatan mood (opsional)"
            value={record.mood.note}
            onChange={e => save(r => ({ ...r, mood: { ...r.mood, note: e.target.value } }))}
            className="w-full p-2 rounded-lg bg-muted/50 border border-border text-sm font-sans"
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
