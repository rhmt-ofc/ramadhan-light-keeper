// LocalStorage data models & helpers for Ramadhan Lantern

export interface PrayerEntry {
  done: boolean;
  time: string;
}

export interface SunnahEntry {
  tarawih: { done: boolean; rakaat: number };
  witir: { done: boolean; rakaat: number };
  dhuha: { done: boolean };
  tahajud: { done: boolean };
}

export interface DailyRecord {
  fasting: {
    isFasting: boolean;
    type: "ramadhan" | "sunnah" | "none_uzur" | "none_other";
    reason: string;
  };
  prayers: {
    subuh: PrayerEntry;
    dzuhur: PrayerEntry;
    ashar: PrayerEntry;
    maghrib: PrayerEntry;
    isya: PrayerEntry;
  };
  sunnah: SunnahEntry;
  quran: {
    pages: number;
    note: string;
    reference: string;
  };
  muhasabah: {
    syukur: string;
    perbaikan: string;
    highlight: string;
  };
  mood: {
    mood: number;
    energy: number;
    note: string;
  };
}

export interface RamadhanRecords {
  [date: string]: DailyRecord;
}

export interface UserProfile {
  name: string;
  username: string;
  bio: string;
  location: string;
  avatar: {
    type: "preset" | "upload";
    presetId: string;
    dataUrl: string;
  };
  goals: {
    quranPagesPerDay: number;
    tarawihRakaatTarget: number;
    notes: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  theme: "light" | "dark";
  location: string;
  ramadhanStart: string;
  enableReminders: boolean;
}

const KEYS = {
  records: "ramadhan_records",
  settings: "ramadhan_settings",
  profile: "ramadhan_profile",
};

function getToday(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createEmptyRecord(): DailyRecord {
  return {
    fasting: { isFasting: false, type: "ramadhan", reason: "" },
    prayers: {
      subuh: { done: false, time: "" },
      dzuhur: { done: false, time: "" },
      ashar: { done: false, time: "" },
      maghrib: { done: false, time: "" },
      isya: { done: false, time: "" },
    },
    sunnah: {
      tarawih: { done: false, rakaat: 8 },
      witir: { done: false, rakaat: 3 },
      dhuha: { done: false },
      tahajud: { done: false },
    },
    quran: { pages: 0, note: "", reference: "" },
    muhasabah: { syukur: "", perbaikan: "", highlight: "" },
    mood: { mood: 3, energy: 3, note: "" },
  };
}

export function getRecords(): RamadhanRecords {
  try {
    const raw = localStorage.getItem(KEYS.records);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveRecords(records: RamadhanRecords) {
  localStorage.setItem(KEYS.records, JSON.stringify(records));
}

export function getTodayRecord(): DailyRecord {
  const records = getRecords();
  const today = getToday();
  if (!records[today]) {
    records[today] = createEmptyRecord();
    saveRecords(records);
  }
  return records[today];
}

export function updateTodayRecord(updater: (record: DailyRecord) => DailyRecord) {
  const records = getRecords();
  const today = getToday();
  if (!records[today]) records[today] = createEmptyRecord();
  records[today] = updater(records[today]);
  saveRecords(records);
  return records[today];
}

export function updateDateRecord(date: string, updater: (record: DailyRecord) => DailyRecord) {
  const records = getRecords();
  if (!records[date]) records[date] = createEmptyRecord();
  records[date] = updater(records[date]);
  saveRecords(records);
  return records[date];
}

export function getDefaultProfile(): UserProfile {
  return {
    name: "User",
    username: "user123",
    bio: "Target Ramadhan 2026: konsisten ibadah & ngaji.",
    location: "Jakarta",
    avatar: { type: "preset", presetId: "lantern_01", dataUrl: "" },
    goals: { quranPagesPerDay: 5, tarawihRakaatTarget: 8, notes: "Fokus: disiplin dan muhasabah." },
    createdAt: getToday(),
    updatedAt: getToday(),
  };
}

export function getProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(KEYS.profile);
    return raw ? JSON.parse(raw) : getDefaultProfile();
  } catch {
    return getDefaultProfile();
  }
}

export function saveProfile(profile: UserProfile) {
  profile.updatedAt = getToday();
  localStorage.setItem(KEYS.profile, JSON.stringify(profile));
}

export function getDefaultSettings(): AppSettings {
  return {
    theme: "light",
    location: "Jakarta",
    ramadhanStart: "2026-02-17",
    enableReminders: false,
  };
}

export function getSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(KEYS.settings);
    return raw ? JSON.parse(raw) : getDefaultSettings();
  } catch {
    return getDefaultSettings();
  }
}

export function saveSettings(settings: AppSettings) {
  localStorage.setItem(KEYS.settings, JSON.stringify(settings));
}

export function exportAllData() {
  return {
    profile: getProfile(),
    settings: getSettings(),
    records: getRecords(),
    exportedAt: new Date().toISOString(),
  };
}

export function importData(data: any, mode: "merge" | "replace") {
  if (mode === "replace") {
    if (data.profile) saveProfile(data.profile);
    if (data.settings) saveSettings(data.settings);
    if (data.records) saveRecords(data.records);
  } else {
    // merge
    if (data.profile) {
      const current = getProfile();
      saveProfile({ ...current, ...data.profile });
    }
    if (data.settings) {
      const current = getSettings();
      saveSettings({ ...current, ...data.settings });
    }
    if (data.records) {
      const current = getRecords();
      const incoming = data.records as RamadhanRecords;
      for (const date of Object.keys(incoming)) {
        if (!current[date]) {
          current[date] = incoming[date];
        }
      }
      saveRecords(current);
    }
  }
}

export function resetAllData() {
  localStorage.removeItem(KEYS.records);
  localStorage.removeItem(KEYS.settings);
  localStorage.removeItem(KEYS.profile);
}

// Statistics helpers
export function getPrayerCount(record: DailyRecord): number {
  const p = record.prayers;
  return [p.subuh, p.dzuhur, p.ashar, p.maghrib, p.isya].filter(x => x.done).length;
}

export function isFullPrayer(record: DailyRecord): boolean {
  return getPrayerCount(record) === 5;
}

export function isFastingDay(record: DailyRecord): boolean {
  return record.fasting.isFasting && (record.fasting.type === "ramadhan" || record.fasting.type === "sunnah");
}

export function isQuranDay(record: DailyRecord): boolean {
  return record.quran.pages > 0;
}

export function computeStats(records: RamadhanRecords) {
  const dates = Object.keys(records).sort();
  let totalFasting = 0;
  let totalFullPrayer = 0;
  let totalQuranPages = 0;
  let quranDays = 0;

  for (const date of dates) {
    const r = records[date];
    if (isFastingDay(r)) totalFasting++;
    if (isFullPrayer(r)) totalFullPrayer++;
    totalQuranPages += r.quran.pages;
    if (isQuranDay(r)) quranDays++;
  }

  // Streaks (backward from today)
  const today = getToday();
  const allDates = [];
  if (dates.length > 0) {
    const start = new Date(dates[0]);
    const end = new Date(today);
    for (let d = new Date(end); d >= start; d.setDate(d.getDate() - 1)) {
      allDates.push(d.toISOString().slice(0, 10));
    }
  }

  let streakFasting = 0;
  let streakPrayer = 0;
  let streakQuran = 0;
  for (const date of allDates) {
    const r = records[date];
    if (!r) break;
    if (isFastingDay(r)) streakFasting++;
    else break;
  }
  for (const date of allDates) {
    const r = records[date];
    if (!r) break;
    if (isFullPrayer(r)) streakPrayer++;
    else break;
  }
  for (const date of allDates) {
    const r = records[date];
    if (!r) break;
    if (isQuranDay(r)) streakQuran++;
    else break;
  }

  return {
    totalFasting,
    totalFullPrayer,
    totalQuranPages,
    avgPagesPerDay: dates.length > 0 ? Math.round((totalQuranPages / dates.length) * 10) / 10 : 0,
    streakFasting,
    streakPrayer,
    streakQuran,
    totalDays: dates.length,
  };
}
