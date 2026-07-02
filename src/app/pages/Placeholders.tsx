import { useState } from "react";
import {
  CheckCircle2, CalendarDays, TrendingUp,
  BookOpen, FlaskConical, Calculator, Globe,
  MessageCircleHeart, Phone, Video, Calendar, Clock,
  Send, ChevronRight, Star, CheckCheck, User, AlertCircle,
  Award, Flame, Target, BookMarked, Mail, Phone as PhoneIcon,
} from "lucide-react";
import { clsx } from "clsx";

// ─── Profile ──────────────────────────────────────────────────────────────────
export function Profile() {
  const achievements = [
    { label: "Top Scorer", desc: "Physics Unit Test", icon: Award, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
    { label: "12-Day Streak", desc: "Consistent learner", icon: Flame, color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20" },
    { label: "96% Attendance", desc: "June 2026", icon: Target, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  ];

  const subjects = [
    { name: "Physics", grade: "A", score: 91, color: "blue" },
    { name: "Mathematics", grade: "A+", score: 96, color: "violet" },
    { name: "Biology", grade: "B+", score: 84, color: "emerald" },
    { name: "English", grade: "A", score: 89, color: "amber" },
    { name: "Social Studies", grade: "B+", score: 82, color: "rose" },
  ];

  const gradeColor: Record<string, string> = {
    blue: "text-blue-400 bg-blue-500/10",
    violet: "text-violet-400 bg-violet-500/10",
    emerald: "text-emerald-400 bg-emerald-500/10",
    amber: "text-amber-400 bg-amber-500/10",
    rose: "text-rose-400 bg-rose-500/10",
  };

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto space-y-6 pb-24 md:pb-10">
      <header className="space-y-1">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">My Profile</h1>
        <p className="text-zinc-400">Your academic identity on Argus.</p>
      </header>

      {/* Student card */}
      <div className="p-6 rounded-3xl border border-zinc-800 space-y-5" style={{ background: "linear-gradient(135deg, rgba(124,77,255,0.08), rgba(14,14,26,1))" }}>
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-violet-500/20 border-2 border-violet-500/30 flex items-center justify-center text-2xl font-bold text-violet-400 shrink-0">
            AM
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold text-white">Aarav Mehta</h2>
            <p className="text-zinc-400 text-sm mt-0.5">Grade 10 · Science Stream · Section B</p>
            <div className="flex items-center gap-3 mt-2">
              <span className="px-2.5 py-0.5 rounded-full bg-violet-500/15 border border-violet-500/25 text-violet-400 text-[10px] font-semibold">Roll No. 24</span>
              <span className="px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-[10px] font-semibold">2026–27</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-zinc-400">
            <Mail size={13} className="text-zinc-600" />
            <span className="truncate">aarav.mehta@argusschool.edu</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <PhoneIcon size={13} className="text-zinc-600" />
            <span>+91 98765 43210</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <BookMarked size={13} className="text-zinc-600" />
            <span>5 subjects enrolled</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <Target size={13} className="text-zinc-600" />
            <span>Overall GPA: 8.9 / 10</span>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="grid grid-cols-3 gap-3">
        {achievements.map(a => (
          <div key={a.label} className={clsx("p-4 rounded-2xl border text-center space-y-1.5", a.bg)}>
            <a.icon size={22} className={clsx("mx-auto", a.color)} />
            <p className="text-xs font-bold text-zinc-200">{a.label}</p>
            <p className="text-[10px] text-zinc-500">{a.desc}</p>
          </div>
        ))}
      </div>

      {/* Subject grades */}
      <div className="p-5 rounded-3xl bg-zinc-900/50 border border-zinc-800 space-y-4">
        <h3 className="font-semibold text-zinc-200">Current Term Grades</h3>
        <div className="space-y-3">
          {subjects.map(s => (
            <div key={s.name} className="flex items-center gap-3">
              <span className="text-sm text-zinc-400 w-28 shrink-0">{s.name}</span>
              <div className="flex-1 h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${s.score}%`, background: s.color === "violet" ? "#7c4dff" : s.color === "blue" ? "#3b82f6" : s.color === "emerald" ? "#10b981" : s.color === "amber" ? "#f59e0b" : "#f43f5e" }} />
              </div>
              <span className={clsx("text-xs font-bold px-2 py-0.5 rounded-lg shrink-0", gradeColor[s.color])}>{s.grade}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Parent info */}
      <div className="p-5 rounded-3xl bg-zinc-900/50 border border-zinc-800 space-y-3">
        <h3 className="font-semibold text-zinc-200">Parent / Guardian</h3>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400">RM</div>
          <div>
            <p className="text-sm font-medium text-zinc-200">Rajesh Mehta</p>
            <p className="text-xs text-zinc-500">Father · +91 98765 00000</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Fees ─────────────────────────────────────────────────────────────────────
export function Fees() {
  const history = [
    { label: "Term 2 Tuition Fee", date: "Sep 1, 2026", amount: "₹18,500" },
    { label: "Library & Lab Fee", date: "Aug 15, 2026", amount: "₹2,200" },
    { label: "Sports Day Fee", date: "Aug 1, 2026", amount: "₹800" },
    { label: "Term 1 Tuition Fee", date: "Apr 3, 2026", amount: "₹18,500" },
  ];

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto space-y-6 pb-24 md:pb-10">
      <header className="space-y-1">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Fees & Payments</h1>
        <p className="text-zinc-400">Track your fee structure and payment history.</p>
      </header>

      <div className="p-6 rounded-3xl border space-y-4" style={{ background: "linear-gradient(135deg, rgba(239,68,68,0.08), rgba(14,14,26,1))", borderColor: "rgba(239,68,68,0.2)" }}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-red-400 font-semibold uppercase tracking-wider mb-1">Due Now</p>
            <h2 className="text-4xl font-bold text-white">₹12,750</h2>
            <p className="text-zinc-400 text-sm mt-1">Term 3 Tuition Fee</p>
            <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
              <AlertCircle size={11} /> Due by Oct 15, 2026
            </p>
          </div>
          <div className="px-3 py-1 rounded-full bg-red-500/15 border border-red-500/25 text-red-400 text-xs font-semibold">Pending</div>
        </div>
        <button className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-colors">
          Pay Now — ₹12,750
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Annual Fee", value: "₹55,000" },
          { label: "Paid This Year", value: "₹40,000", color: "text-emerald-400" },
          { label: "Balance Due", value: "₹15,000", color: "text-red-400" },
        ].map(s => (
          <div key={s.label} className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 text-center">
            <p className={clsx("text-xl font-bold", s.color ?? "text-zinc-100")}>{s.value}</p>
            <p className="text-xs text-zinc-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="p-6 rounded-3xl bg-zinc-900/50 border border-zinc-800 space-y-3">
        <h3 className="text-lg font-semibold">Payment History</h3>
        {history.map((item, i) => (
          <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-zinc-800/40 border border-zinc-800">
            <div>
              <p className="text-sm font-medium text-zinc-200">{item.label}</p>
              <p className="text-xs text-zinc-500 mt-0.5">{item.date}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-zinc-200">{item.amount}</p>
              <div className="flex items-center justify-end gap-1 mt-0.5">
                <CheckCheck size={10} className="text-emerald-400" />
                <span className="text-[10px] text-emerald-400 font-medium">Paid</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Attendance ───────────────────────────────────────────────────────────────
type DayStatus = "present" | "absent" | "holiday" | "weekend" | "future";

const SUBJECTS_ATT = [
  { name: "Physics", icon: FlaskConical, color: "blue", present: 22, total: 24 },
  { name: "Mathematics", icon: Calculator, color: "violet", present: 24, total: 24 },
  { name: "Biology", icon: FlaskConical, color: "emerald", present: 22, total: 23 },
  { name: "English", icon: BookOpen, color: "amber", present: 21, total: 22 },
  { name: "Social Studies", icon: Globe, color: "rose", present: 20, total: 22 },
];

function buildCalendar() {
  const absents = new Set([5, 12, 20]);
  const holidays = new Set([15]);
  const today = 25;
  const days: { day: number; status: DayStatus }[] = [];
  for (let d = 1; d <= 30; d++) {
    const dow = (d + 0) % 7;
    const isWeekend = dow === 0 || dow === 6;
    let status: DayStatus;
    if (isWeekend) status = "weekend";
    else if (holidays.has(d)) status = "holiday";
    else if (d > today) status = "future";
    else if (absents.has(d)) status = "absent";
    else status = "present";
    days.push({ day: d, status });
  }
  return days;
}

const calDays = buildCalendar();
const calColorMap: Record<DayStatus, string> = {
  present: "bg-emerald-500/25 text-emerald-300 border-emerald-500/30",
  absent: "bg-red-500/20 text-red-400 border-red-500/30",
  holiday: "bg-amber-500/15 text-amber-400 border-amber-500/25",
  weekend: "text-zinc-700 border-zinc-800/40",
  future: "text-zinc-700 border-zinc-800/40",
};
const barColorMap: Record<string, string> = {
  blue: "bg-blue-500", violet: "bg-violet-500",
  emerald: "bg-emerald-500", amber: "bg-amber-500", rose: "bg-rose-500",
};

export function Attendance() {
  const totalDays = calDays.filter(d => d.status !== "weekend" && d.status !== "future").length;
  const presentDays = calDays.filter(d => d.status === "present").length;
  const absentDays = calDays.filter(d => d.status === "absent").length;
  const holidayDays = calDays.filter(d => d.status === "holiday").length;
  const pct = Math.round((presentDays / totalDays) * 100);

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto space-y-6 pb-24 md:pb-10">
      <header className="space-y-1">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Attendance</h1>
        <p className="text-zinc-400">Your presence record for the current academic term.</p>
      </header>

      <div className="p-6 rounded-3xl border space-y-5" style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.08), rgba(14,14,26,1))", borderColor: "rgba(16,185,129,0.2)" }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-emerald-400 font-semibold uppercase tracking-wider mb-1">Overall Attendance</p>
            <div className="flex items-end gap-3">
              <span className="text-6xl font-bold text-white">{pct}%</span>
              <span className="text-emerald-400 text-sm font-medium pb-2 flex items-center gap-1">
                <TrendingUp size={14} /> Above minimum
              </span>
            </div>
            <p className="text-zinc-400 text-sm mt-1">{presentDays} present · {absentDays} absent · {holidayDays} holiday</p>
          </div>
          <div className="relative w-20 h-20 shrink-0">
            <svg viewBox="0 0 36 36" className="rotate-[-90deg] w-full h-full">
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="#10b981" strokeWidth="3"
                strokeDasharray={`${pct} ${100 - pct}`} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-emerald-400">{pct}%</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "This Month", val: `${presentDays}/${totalDays} days` },
            { label: "Min. Required", val: "75%" },
            { label: "Status", val: "Safe ✓", extra: "text-emerald-400" },
          ].map(s => (
            <div key={s.label} className="p-3 rounded-xl bg-white/5 text-center">
              <p className={clsx("text-sm font-semibold", s.extra ?? "text-zinc-200")}>{s.val}</p>
              <p className="text-[10px] text-zinc-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-5 rounded-3xl bg-zinc-900/50 border border-zinc-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold flex items-center gap-2">
            <CalendarDays size={18} className="text-violet-400" />
            June 2026
          </h3>
          <div className="flex items-center gap-3 text-[10px] text-zinc-500">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500/50 inline-block" />Present</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500/50 inline-block" />Absent</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500/50 inline-block" />Holiday</span>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {["M", "T", "W", "Th", "F", "Sa", "Su"].map((d, i) => (
            <div key={i} className="text-center text-[10px] text-zinc-600 font-semibold pb-1">{d}</div>
          ))}
          {calDays.map(({ day, status }) => (
            <div key={day} className={clsx("aspect-square flex items-center justify-center text-xs font-medium rounded-lg border", calColorMap[status])}>
              {day}
            </div>
          ))}
        </div>
      </div>

      <div className="p-5 rounded-3xl bg-zinc-900/50 border border-zinc-800 space-y-4">
        <h3 className="font-semibold">Subject-wise Attendance</h3>
        <div className="space-y-3">
          {SUBJECTS_ATT.map(s => {
            const subPct = Math.round((s.present / s.total) * 100);
            return (
              <div key={s.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-zinc-300 font-medium">
                    <s.icon size={13} />
                    {s.name}
                  </span>
                  <span className="text-xs font-semibold text-zinc-400">{s.present}/{s.total} · {subPct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                  <div className={clsx("h-full rounded-full transition-all duration-700", barColorMap[s.color])} style={{ width: `${subPct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Connect with Teacher ─────────────────────────────────────────────────────
interface Teacher {
  name: string; subject: string; initials: string;
  rating: number; available: boolean; nextSlot: string; color: string;
}
const TEACHERS: Teacher[] = [
  { name: "Mr. Arjun Sharma", subject: "Physics", initials: "AS", rating: 4.9, available: true, nextSlot: "Today, 4:30 PM", color: "blue" },
  { name: "Ms. Preethi Nair", subject: "Mathematics", initials: "PN", rating: 4.8, available: true, nextSlot: "Today, 5:00 PM", color: "violet" },
  { name: "Dr. Rajan Mehta", subject: "Biology", initials: "RM", rating: 4.7, available: false, nextSlot: "Thu, Jun 26, 10:00 AM", color: "emerald" },
  { name: "Mrs. Sunita Rao", subject: "English", initials: "SR", rating: 4.6, available: false, nextSlot: "Fri, Jun 27, 3:30 PM", color: "amber" },
];
const teacherBadge: Record<string, string> = {
  blue: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  violet: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  emerald: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  amber: "bg-amber-500/20 text-amber-400 border-amber-500/30",
};

export function ConnectWithTeacher() {
  const [selected, setSelected] = useState<Teacher | null>(null);
  const [concern, setConcern] = useState("");
  const [meetType, setMeetType] = useState<"video" | "phone" | "in-person">("video");
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState("");
  const [chatMsgs, setChatMsgs] = useState([
    { from: "teacher", text: "Hello! Feel free to message me about any concerns regarding Aarav's progress.", time: "Yesterday, 4:00 PM" },
  ]);

  const sendMessage = () => {
    if (!message.trim()) return;
    setChatMsgs(prev => [...prev, { from: "parent", text: message, time: "Just now" }]);
    setMessage("");
    setTimeout(() => {
      setChatMsgs(prev => [...prev, { from: "teacher", text: "Thank you for reaching out. I'll get back to you shortly.", time: "Just now" }]);
    }, 1200);
  };

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto space-y-6 pb-24 md:pb-10">
      <header className="space-y-1">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight flex items-center gap-3">
          <MessageCircleHeart className="text-violet-400" size={32} />
          Connect with Teacher
        </h1>
        <p className="text-zinc-400">Schedule meetings, raise concerns, or send a message — for parents &amp; students.</p>
      </header>

      {/* Upcoming meeting */}
      <div className="p-4 rounded-2xl border border-violet-500/25 space-y-3" style={{ background: "rgba(124,77,255,0.06)" }}>
        <p className="text-xs text-violet-400 font-semibold uppercase tracking-wider">Upcoming Meeting</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center">
              <Video size={18} className="text-violet-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-100">Mr. Arjun Sharma <span className="text-zinc-500 font-normal">— Physics</span></p>
              <p className="text-xs text-zinc-400 flex items-center gap-2 mt-0.5">
                <Calendar size={10} />Wed, Jun 25 · 4:30 PM
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 text-[10px] font-semibold">
            <CheckCircle2 size={10} /> Confirmed
          </div>
        </div>
      </div>

      {/* Teacher list */}
      <div className="space-y-3">
        <h2 className="font-semibold text-zinc-200">Select a Teacher</h2>
        {TEACHERS.map(t => (
          <button key={t.name} onClick={() => { setSelected(t); setSent(false); }}
            className={clsx("w-full p-4 rounded-2xl border text-left transition-all flex items-center gap-4", selected?.name === t.name ? "border-violet-500/40" : "border-zinc-800 bg-zinc-900/40 hover:bg-zinc-800/50")}
            style={selected?.name === t.name ? { background: "rgba(124,77,255,0.08)" } : {}}
          >
            <div className={clsx("w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold border shrink-0", teacherBadge[t.color])}>
              {t.initials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="font-semibold text-zinc-100">{t.name}</p>
                {t.available && <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[9px] font-semibold">Available today</span>}
              </div>
              <p className="text-xs text-zinc-400">{t.subject}</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="flex items-center gap-0.5 text-[10px] text-amber-400"><Star size={9} fill="currentColor" />{t.rating}</span>
                <span className="flex items-center gap-1 text-[10px] text-zinc-500"><Clock size={9} />Next: {t.nextSlot}</span>
              </div>
            </div>
            <ChevronRight size={16} className="text-zinc-600 shrink-0" />
          </button>
        ))}
      </div>

      {/* Booking form */}
      {selected && (
        <div className="p-5 rounded-3xl border border-zinc-800 bg-zinc-900/50 space-y-4">
          <h3 className="font-semibold text-zinc-100 flex items-center gap-2">
            <Calendar size={16} className="text-violet-400" />
            Book a Meeting with {selected.name.split(" ").slice(1).join(" ")}
          </h3>
          {sent ? (
            <div className="flex flex-col items-center py-8 gap-3 text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 size={28} className="text-emerald-400" />
              </div>
              <p className="font-semibold text-zinc-100">Request Sent!</p>
              <p className="text-sm text-zinc-400 max-w-xs">Your meeting request with {selected.name} has been submitted. You'll receive a confirmation once accepted.</p>
              <p className="text-xs text-zinc-600">Estimated response: within 24 hours</p>
            </div>
          ) : (
            <>
              <div>
                <p className="text-xs text-zinc-500 mb-2 font-medium">Meeting Format</p>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { id: "video" as const, label: "Video Call", Icon: Video },
                    { id: "phone" as const, label: "Phone Call", Icon: Phone },
                    { id: "in-person" as const, label: "In Person", Icon: User },
                  ]).map(({ id, label, Icon }) => (
                    <button key={id} onClick={() => setMeetType(id)}
                      className={clsx("flex flex-col items-center gap-1.5 py-3 rounded-xl border text-xs font-medium transition-all", meetType === id ? "border-violet-500/50 text-violet-300" : "border-zinc-700 text-zinc-500 hover:border-zinc-600")}
                      style={meetType === id ? { background: "rgba(124,77,255,0.1)" } : {}}
                    >
                      <Icon size={16} />{label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-3 rounded-xl border border-zinc-700/50 bg-zinc-800/40 flex items-center gap-3">
                <Clock size={14} className="text-violet-400 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-zinc-200">Next available slot</p>
                  <p className="text-xs text-zinc-400">{selected.nextSlot}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-zinc-500 mb-2 font-medium">Reason / Concern <span className="text-zinc-700">(required)</span></p>
                <textarea value={concern} onChange={e => setConcern(e.target.value)}
                  placeholder="e.g. Aarav is struggling with quadratic equations and I'd like to discuss support options..."
                  rows={3}
                  className="w-full p-3 rounded-xl bg-zinc-800/50 border border-zinc-700 text-sm text-zinc-200 placeholder:text-zinc-600 outline-none focus:border-violet-500/50 resize-none transition-colors"
                />
              </div>
              <button onClick={() => concern.trim() && setSent(true)} disabled={!concern.trim()}
                className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold transition-colors">
                Send Meeting Request
              </button>
            </>
          )}
        </div>
      )}

      {/* Message thread */}
      {selected && (
        <div className="p-5 rounded-3xl border border-zinc-800 bg-zinc-900/50 space-y-4">
          <h3 className="font-semibold text-zinc-100 flex items-center gap-2">
            <MessageCircleHeart size={16} className="text-violet-400" />
            Message {selected.name.split(" ")[1]} directly
          </h3>
          <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
            {chatMsgs.map((m, i) => (
              <div key={i} className={clsx("flex flex-col max-w-[80%]", m.from === "parent" ? "ml-auto items-end" : "items-start")}>
                <div className={clsx("px-3 py-2 rounded-2xl text-sm leading-relaxed", m.from === "parent" ? "bg-violet-600 text-white rounded-br-sm" : "bg-zinc-800 text-zinc-200 border border-zinc-700 rounded-bl-sm")}>
                  {m.text}
                </div>
                <span className="text-[9px] text-zinc-600 mt-1">{m.from === "teacher" ? `${selected.name} · ` : "You · "}{m.time}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 p-2 rounded-xl border border-zinc-700 bg-zinc-800/50 focus-within:border-violet-500/50 transition-colors">
            <input value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMessage()}
              placeholder="Write a message..." className="flex-1 bg-transparent text-sm text-zinc-200 placeholder:text-zinc-600 outline-none px-1" />
            <button onClick={sendMessage} disabled={!message.trim()} className="w-8 h-8 rounded-lg bg-violet-500/20 text-violet-400 disabled:opacity-30 flex items-center justify-center hover:bg-violet-500/30 transition-colors">
              <Send size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// End of file
