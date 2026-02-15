import React, { useState } from "react";
import { getProfile, saveProfile, getRecords, computeStats, type UserProfile } from "@/lib/storage";
import { UserIcon, StarIcon } from "@/components/Icons";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const CHART_COLORS = ["hsl(130, 18%, 37%)", "hsl(43, 72%, 52%)", "hsl(0, 84%, 60%)"];

const Profile: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(getProfile());
  const [editing, setEditing] = useState(false);
  const records = getRecords();
  const stats = computeStats(records);

  const handleSave = () => {
    saveProfile(profile);
    setEditing(false);
  };

  // Chart data
  const dates = Object.keys(records).sort().slice(-14);
  const lineData = dates.map(d => ({ date: d.slice(5), pages: records[d].quran.pages }));
  const barData = dates.map(d => {
    const p = records[d].prayers;
    const count = [p.subuh, p.dzuhur, p.ashar, p.maghrib, p.isya].filter(x => x.done).length;
    return { date: d.slice(5), sholat: count };
  });

  let fastingDays = 0, notFastingDays = 0;
  Object.values(records).forEach(r => {
    if (r.fasting.isFasting && (r.fasting.type === "ramadhan" || r.fasting.type === "sunnah")) fastingDays++;
    else notFastingDays++;
  });
  const pieData = [
    { name: "Puasa", value: fastingDays },
    { name: "Tidak", value: notFastingDays },
  ];

  return (
    <div className="space-y-4">
      {/* Profile Card */}
      <div className="glass-card p-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 rounded-full bg-primary/15 flex items-center justify-center">
            <UserIcon size={28} className="text-primary" />
          </div>
          <div>
            <h2 className="font-serif text-lg font-bold">{profile.name}</h2>
            <p className="text-xs text-muted-foreground font-sans">@{profile.username}</p>
          </div>
        </div>

        {editing ? (
          <div className="space-y-2">
            <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} placeholder="Nama" className="w-full p-2 rounded-lg bg-muted/50 border border-border text-sm font-sans" />
            <input value={profile.username} onChange={e => setProfile({ ...profile, username: e.target.value })} placeholder="Username" className="w-full p-2 rounded-lg bg-muted/50 border border-border text-sm font-sans" />
            <textarea value={profile.bio} onChange={e => setProfile({ ...profile, bio: e.target.value })} placeholder="Bio" className="w-full p-2 rounded-lg bg-muted/50 border border-border text-sm font-sans resize-none h-16" />
            <input value={profile.location} onChange={e => setProfile({ ...profile, location: e.target.value })} placeholder="Lokasi" className="w-full p-2 rounded-lg bg-muted/50 border border-border text-sm font-sans" />
            <div className="border-t border-border pt-2 mt-2">
              <label className="text-xs font-semibold text-muted-foreground font-sans">Target Quran/hari</label>
              <input type="number" value={profile.goals.quranPagesPerDay} onChange={e => setProfile({ ...profile, goals: { ...profile.goals, quranPagesPerDay: Number(e.target.value) } })} className="w-full p-2 rounded-lg bg-muted/50 border border-border text-sm font-sans" />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground font-sans">Target Tarawih (rakaat)</label>
              <input type="number" value={profile.goals.tarawihRakaatTarget} onChange={e => setProfile({ ...profile, goals: { ...profile.goals, tarawihRakaatTarget: Number(e.target.value) } })} className="w-full p-2 rounded-lg bg-muted/50 border border-border text-sm font-sans" />
            </div>
            <textarea value={profile.goals.notes} onChange={e => setProfile({ ...profile, goals: { ...profile.goals, notes: e.target.value } })} placeholder="Catatan goals" className="w-full p-2 rounded-lg bg-muted/50 border border-border text-sm font-sans resize-none h-14" />
            <div className="flex gap-2">
              <button onClick={() => setEditing(false)} className="flex-1 py-2 rounded-lg bg-muted text-foreground font-semibold text-sm font-sans">Batal</button>
              <button onClick={handleSave} className="flex-1 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-sm font-sans">Simpan</button>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-sm font-sans text-muted-foreground mb-2">{profile.bio}</p>
            <p className="text-xs font-sans text-muted-foreground">📍 {profile.location}</p>
            <div className="mt-3 p-3 rounded-lg bg-muted/50">
              <p className="text-xs font-sans"><strong>Target Quran:</strong> {profile.goals.quranPagesPerDay} hal/hari</p>
              <p className="text-xs font-sans"><strong>Target Tarawih:</strong> {profile.goals.tarawihRakaatTarget} rakaat</p>
              {profile.goals.notes && <p className="text-xs font-sans mt-1 text-muted-foreground">{profile.goals.notes}</p>}
            </div>
            <button onClick={() => setEditing(true)} className="mt-3 w-full py-2 rounded-lg bg-primary/10 text-primary font-semibold text-sm font-sans">Edit Profil</button>
          </div>
        )}
      </div>

      {/* Statistics */}
      <div className="glass-card p-4" id="statistik">
        <div className="flex items-center gap-2 mb-3">
          <StarIcon size={20} className="text-gold" />
          <h3 className="font-serif text-base font-bold">Statistik</h3>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Hari Puasa", value: stats.totalFasting },
            { label: "Sholat Lengkap", value: stats.totalFullPrayer },
            { label: "Total Hal. Quran", value: stats.totalQuranPages },
            { label: "Rata-rata/hari", value: stats.avgPagesPerDay },
            { label: "Streak Puasa", value: `${stats.streakFasting} hari` },
            { label: "Streak Sholat", value: `${stats.streakPrayer} hari` },
            { label: "Streak Quran", value: `${stats.streakQuran} hari` },
            { label: "Total Hari", value: stats.totalDays },
          ].map(s => (
            <div key={s.label} className="p-3 rounded-lg bg-muted/50 text-center">
              <p className="text-lg font-bold font-sans">{s.value}</p>
              <p className="text-[10px] text-muted-foreground font-sans">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Charts */}
      {dates.length > 0 && (
        <>
          <div className="glass-card p-4">
            <h3 className="font-serif text-base font-bold mb-3">Halaman Quran / Hari</h3>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={lineData}>
                <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Line type="monotone" dataKey="pages" stroke="hsl(43, 72%, 52%)" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card p-4">
            <h3 className="font-serif text-base font-bold mb-3">Sholat Completion / Hari</h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={barData}>
                <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} domain={[0, 5]} />
                <Tooltip />
                <Bar dataKey="sholat" fill="hsl(130, 18%, 37%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card p-4">
            <h3 className="font-serif text-base font-bold mb-3">Puasa vs Tidak</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
};

export default Profile;
