import { useState, useEffect } from "react";
import {
  ChevronLeft, ChevronRight, Bookmark, BookmarkCheck,
  Volume2, AlertTriangle, ThumbsUp, Play, Pause,
  PenLine, Send, Eye, EyeOff, MessageSquare, Check,
  BarChart3, Headphones, Users, Clock, Mic, History,
  Radio, Star,
} from "lucide-react";
import { Link } from "react-router";
import { clsx } from "clsx";

// ── Types ────────────────────────────────────────────────────────────────────
type SidePanelTab = "questions" | "voice" | "bookmarks" | "poll";

interface Annotation {
  text: string;
  color: "amber" | "purple" | "cyan" | "green";
  timestamp: string;
  position: "top-right" | "top-left" | "bottom-left" | "bottom-center";
}
interface VoiceNote { id: string; label: string; duration: string; timestamp: string; }
interface WhiteboardSnap { id: string; label: string; timestamp: string; colors: [string, string]; }
interface PeerQuestion {
  id: number; author: string; initials: string; text: string;
  slide: number; time: string; votes: number; answered: boolean; answer: string | null;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface Slide { [key: string]: any; }

// ── Static Data ──────────────────────────────────────────────────────────────
const SESSION = {
  teacher: "Mr. Arjun Sharma",
  subject: "Physics · Grade 10B",
  code: "PHY-10B",
  startTime: "09:15 AM",
  liveStudents: 28,
};

const SLIDES: Slide[] = [
  {
    id: 0, type: "title",
    title: "Kinematics & Motion",
    subtitle: "Chapter 4 — Understanding Movement in the Physical World",
    voiceNotes: [
      { id: "v0-1", label: "Introduction and today's agenda", duration: "1:23", timestamp: "09:15 AM" },
    ],
    annotation: null,
    paceSeconds: 183, hasInterruption: false, hasPoll: false,
  },
  {
    id: 1, type: "definition",
    title: "What is Motion?",
    definition: "Motion is the change in position of an object with respect to time, measured relative to a chosen reference point.",
    keyTerms: ["Displacement (Δx)", "Velocity (v)", "Acceleration (a)", "Reference Frame"],
    voiceNotes: [
      { id: "v1-1", label: "Reference frames — the train window example", duration: "0:48", timestamp: "09:19 AM" },
    ],
    annotation: { text: "Reference point matters — motion is always RELATIVE to something!", color: "amber", timestamp: "09:18 AM", position: "top-right" } as Annotation,
    paceSeconds: 256, hasInterruption: false, hasPoll: false,
  },
  {
    id: 2, type: "list",
    title: "Types of Motion",
    items: [
      { icon: "→", label: "Linear", desc: "Along a straight line", color: "sky" },
      { icon: "↻", label: "Circular", desc: "Along a circular path", color: "violet" },
      { icon: "↔", label: "Oscillatory", desc: "Back-and-forth about a fixed point", color: "emerald" },
      { icon: "⊛", label: "Random", desc: "Unpredictable, multi-directional", color: "orange" },
    ],
    voiceNotes: [],
    annotation: { text: "Oscillatory = pendulum — EXAM FAVOURITE every year ⭐", color: "purple", timestamp: "09:26 AM", position: "bottom-left" } as Annotation,
    paceSeconds: 312, hasInterruption: false, hasPoll: false,
  },
  {
    id: 3, type: "formula",
    title: "Mass-Energy Equivalence",
    formula: "E = mc²",
    breakdown: [
      { symbol: "E", label: "Energy", unit: "Joules (J)", color: "sky" },
      { symbol: "m", label: "Mass", unit: "Kilograms (kg)", color: "violet" },
      { symbol: "c", label: "Speed of light", unit: "≈ 3 × 10⁸ m/s", color: "emerald" },
    ],
    voiceNotes: [
      { id: "v3-1", label: "This is the tricky part — listen again", duration: "2:11", timestamp: "09:33 AM" },
    ],
    annotation: { text: "c² ≈ 9×10¹⁶  →  just 1 gram of mass = 90 trillion joules!", color: "cyan", timestamp: "09:31 AM", position: "top-left" } as Annotation,
    paceSeconds: 487, hasInterruption: false, hasPoll: false,
  },
  {
    id: 4, type: "poll",
    title: "Newton's First Law",
    law: "An object at rest stays at rest, and an object in motion stays in motion at constant velocity — unless acted on by a net external force.",
    question: "Quick Check: What keeps a satellite in stable orbit around Earth?",
    options: [
      "Inertia + gravity working together",
      "A constant rocket thrust",
      "Earth's magnetic field",
      "Zero gravity in space",
    ],
    correctIndex: 0,
    results: [62, 17, 12, 9],
    voiceNotes: [],
    annotation: null,
    paceSeconds: 564, hasInterruption: false, hasPoll: true,
  },
  {
    id: 5, type: "comparison",
    title: "Speed vs. Velocity",
    left: { label: "Speed", color: "sky", items: ["Scalar quantity", "Magnitude only", "Always ≥ 0", "Example: odometer"] },
    right: { label: "Velocity", color: "violet", items: ["Vector quantity", "Magnitude + Direction", "Can be negative", "Example: GPS tracking"] },
    voiceNotes: [
      { id: "v5-1", label: "Circular motion trick Q — constant speed, changing velocity", duration: "1:05", timestamp: "09:51 AM" },
    ],
    annotation: { text: "Trick Q: Can you have constant speed but changing velocity? YES — circular motion!", color: "amber", timestamp: "09:49 AM", position: "bottom-center" } as Annotation,
    paceSeconds: 428, hasInterruption: false, hasPoll: false,
  },
  {
    id: 6, type: "graph",
    title: "Displacement-Time Graphs",
    rules: [
      "Slope of d-t graph = velocity",
      "Positive slope → moving forward",
      "Negative slope → moving backward",
      "Horizontal line → at rest",
      "Area under v-t graph = displacement",
    ],
    voiceNotes: [],
    annotation: null,
    paceSeconds: 124, hasInterruption: true,
    interruptionNote: "Assembly drill — class ended here at 10:03 AM. Your teacher has bookmarked this point. Resume from here next session.",
    hasPoll: false,
  },
  {
    id: 7, type: "problems",
    title: "Practice Problems",
    problems: [
      { q: "A car travels 60 km in 1 hour. What is its average speed in m/s?", hint: "Convert: km → m, h → s" },
      { q: "A ball thrown upward at 20 m/s. When does it reach max height? (g = 10 m/s²)", hint: "At max height, v = 0" },
      { q: "Convert 72 km/h into m/s.", hint: "Multiply by 5/18" },
    ],
    voiceNotes: [],
    annotation: null,
    paceSeconds: 0, hasInterruption: false, hasPoll: false,
  },
];

const WHITEBOARD_SNAPS: WhiteboardSnap[] = [
  { id: "wb-1", label: "Reference frame diagram (train)", timestamp: "09:20 AM", colors: ["#7c4dff", "#22d3ee"] },
  { id: "wb-2", label: "Force diagram — Newton's cradle", timestamp: "09:43 AM", colors: ["#f59e0b", "#7c4dff"] },
  { id: "wb-3", label: "Satellite orbit sketch (erased)", timestamp: "09:47 AM", colors: ["#10b981", "#3b82f6"] },
];

const INIT_PEER_QUESTIONS: PeerQuestion[] = [
  { id: 1, author: "Priya M.", initials: "PM", text: "Does the reference frame have to be stationary?", slide: 1, time: "09:21 AM", votes: 8, answered: true, answer: "Not at all! Any frame works — but the measured values change depending on which one you pick." },
  { id: 2, author: "Arjun K.", initials: "AK", text: "Is oscillatory motion the same as Simple Harmonic Motion?", slide: 2, time: "09:27 AM", votes: 12, answered: true, answer: "SHM is a special case of oscillatory motion where restoring force is proportional to displacement." },
  { id: 3, author: "Deepa R.", initials: "DR", text: "How much energy is in exactly 1 gram of matter?", slide: 3, time: "09:36 AM", votes: 5, answered: false, answer: null },
  { id: 4, author: "Sona T.", initials: "ST", text: "Can you show the satellite orbit diagram again?", slide: 4, time: "09:46 AM", votes: 3, answered: false, answer: null },
];

// ── Helpers ──────────────────────────────────────────────────────────────────
function fmt(s: number) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

const ANN_STYLE: Record<string, string> = {
  amber: "bg-amber-950/80 border-amber-500/40 text-amber-300",
  purple: "bg-purple-950/80 border-purple-500/40 text-purple-300",
  cyan: "bg-cyan-950/80 border-cyan-500/40 text-cyan-300",
  green: "bg-emerald-950/80 border-emerald-500/40 text-emerald-300",
};
const ANN_POS: Record<string, string> = {
  "top-right": "top-3 right-3",
  "top-left": "top-3 left-3",
  "bottom-left": "bottom-16 left-3",
  "bottom-center": "bottom-3 left-1/2 -translate-x-1/2",
};

// ── Sub-Components ───────────────────────────────────────────────────────────
function AnnotationTag({ a }: { a: Annotation }) {
  return (
    <div className={clsx("absolute z-20 max-w-[190px] px-3 py-2 rounded-xl border backdrop-blur-sm text-xs font-medium leading-tight shadow-lg", ANN_STYLE[a.color], ANN_POS[a.position])}>
      <div className="flex items-center gap-1 mb-1 opacity-60">
        <PenLine size={9} />
        <span className="font-mono text-[9px]">{a.timestamp}</span>
      </div>
      {a.text}
    </div>
  );
}

function Waveform({ active }: { active: boolean }) {
  const H = [3, 7, 11, 15, 10, 17, 8, 13, 17, 11, 15, 8, 13, 6, 10, 4];
  return (
    <div className="flex items-center gap-[2px] h-5 flex-1">
      {H.map((h, i) => (
        <div key={i} className={clsx("w-[2px] rounded-full transition-all duration-300", active ? "bg-violet-400" : "bg-zinc-700")}
          style={{ height: active ? `${h}px` : "3px", transitionDelay: active ? `${i * 18}ms` : "0ms" }} />
      ))}
    </div>
  );
}

// ── Slide Renderers ──────────────────────────────────────────────────────────
const SERIF = { fontFamily: "'DM Serif Display', serif" };

function SlideTitle({ s }: { s: Slide }) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-10 gap-5">
      <div className="px-4 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-400 text-[10px] font-medium tracking-widest uppercase">
        {SESSION.subject}
      </div>
      <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight" style={SERIF}>{s.title}</h1>
      <p className="text-zinc-400 text-base md:text-lg">{s.subtitle}</p>
      <div className="flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-sm text-emerald-300">{SESSION.teacher} opened this session at {SESSION.startTime}</span>
      </div>
    </div>
  );
}

function SlideDefinition({ s }: { s: Slide }) {
  return (
    <div className="flex flex-col justify-center h-full px-8 md:px-14 gap-6">
      <h2 className="text-3xl md:text-4xl font-bold text-white" style={SERIF}>{s.title}</h2>
      <div className="p-4 md:p-5 rounded-2xl bg-white/5 border border-white/10">
        <p className="text-base md:text-lg text-zinc-200 leading-relaxed">{s.definition}</p>
      </div>
      <div>
        <p className="text-[10px] text-zinc-500 uppercase tracking-wider mb-3 font-mono">Key Terms</p>
        <div className="flex flex-wrap gap-2">
          {(s.keyTerms as string[]).map(t => (
            <span key={t} className="px-3 py-1.5 rounded-lg bg-violet-500/15 border border-violet-500/25 text-violet-300 text-sm font-medium">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SlideList({ s }: { s: Slide }) {
  const cm: Record<string, string> = {
    sky: "bg-sky-500/15 border-sky-500/25 text-sky-300",
    violet: "bg-violet-500/15 border-violet-500/25 text-violet-300",
    emerald: "bg-emerald-500/15 border-emerald-500/25 text-emerald-300",
    orange: "bg-orange-500/15 border-orange-500/25 text-orange-300",
  };
  return (
    <div className="flex flex-col justify-center h-full px-8 md:px-14 gap-5">
      <h2 className="text-3xl md:text-4xl font-bold text-white" style={SERIF}>{s.title}</h2>
      <div className="grid grid-cols-2 gap-3">
        {(s.items as { icon: string; label: string; desc: string; color: string }[]).map(item => (
          <div key={item.label} className={clsx("p-4 rounded-2xl border flex flex-col gap-1.5", cm[item.color])}>
            <span className="text-2xl">{item.icon}</span>
            <span className="font-bold text-sm md:text-base">{item.label}</span>
            <span className="text-xs opacity-75">{item.desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SlideFormula({ s }: { s: Slide }) {
  const cm: Record<string, string> = { sky: "text-sky-400", violet: "text-violet-400", emerald: "text-emerald-400" };
  const bg: Record<string, string> = { sky: "bg-sky-500/10 border-sky-500/20", violet: "bg-violet-500/10 border-violet-500/20", emerald: "bg-emerald-500/10 border-emerald-500/20" };
  return (
    <div className="flex flex-col justify-center h-full px-8 md:px-14 gap-5">
      <h2 className="text-2xl md:text-3xl font-bold text-white" style={SERIF}>{s.title}</h2>
      <div className="flex items-center justify-center py-6">
        <span className="text-6xl md:text-8xl font-bold text-white tracking-tight" style={SERIF}>{s.formula}</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {(s.breakdown as { symbol: string; label: string; unit: string; color: string }[]).map(b => (
          <div key={b.symbol} className={clsx("p-3 rounded-xl border text-center", bg[b.color])}>
            <div className={clsx("text-3xl font-bold mb-1", cm[b.color])} style={SERIF}>{b.symbol}</div>
            <div className="text-white text-xs font-semibold">{b.label}</div>
            <div className="text-zinc-500 text-[10px] font-mono mt-0.5">{b.unit}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SlidePoll({ s, voted, onVote }: { s: Slide; voted: number | null; onVote: (i: number) => void }) {
  return (
    <div className="flex flex-col justify-center h-full px-8 md:px-14 gap-4">
      <h2 className="text-2xl md:text-3xl font-bold text-white" style={SERIF}>{s.title}</h2>
      <p className="text-zinc-400 text-sm leading-relaxed border-l-2 border-violet-500 pl-3">{s.law}</p>
      <div className="p-4 rounded-2xl bg-violet-500/10 border border-violet-500/20">
        <p className="text-white font-semibold text-sm mb-3">{s.question}</p>
        <div className="space-y-2">
          {(s.options as string[]).map((opt, i) => {
            const isCorrect = i === s.correctIndex;
            const isChosen = voted === i;
            const pct = s.results[i] as number;
            if (voted !== null) {
              return (
                <div key={i} className={clsx("relative p-3 rounded-xl border text-xs overflow-hidden", isCorrect ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : isChosen ? "border-red-500/25 bg-red-500/5 text-red-400" : "border-white/10 text-zinc-500")}>
                  <div className={clsx("absolute left-0 top-0 h-full opacity-20", isCorrect ? "bg-emerald-500" : "bg-zinc-600")} style={{ width: `${pct}%`, transition: "width 0.7s ease" }} />
                  <div className="relative flex items-center justify-between">
                    <span className="pr-2">{opt}</span>
                    <span className="font-mono shrink-0">{pct}%</span>
                  </div>
                  {isCorrect && <Check size={10} className="absolute right-10 top-3.5 text-emerald-400" />}
                </div>
              );
            }
            return (
              <button key={i} onClick={() => onVote(i)} className="w-full p-3 rounded-xl border border-white/10 bg-white/5 hover:bg-violet-500/10 hover:border-violet-500/30 text-xs text-zinc-300 text-left transition-all">
                {opt}
              </button>
            );
          })}
        </div>
        {voted !== null && (
          <div className="mt-3 flex items-center gap-1.5 text-[10px] text-zinc-600">
            <Users size={10} />
            <span>{SESSION.liveStudents} live responses · anonymous</span>
          </div>
        )}
      </div>
    </div>
  );
}

function SlideComparison({ s }: { s: Slide }) {
  const side = (col: { label: string; color: string; items: string[] }) => (
    <div className={clsx("p-4 md:p-5 rounded-2xl border flex flex-col gap-3 flex-1", col.color === "sky" ? "bg-sky-500/10 border-sky-500/20" : "bg-violet-500/10 border-violet-500/20")}>
      <span className={clsx("text-base font-bold", col.color === "sky" ? "text-sky-400" : "text-violet-400")} style={SERIF}>{col.label}</span>
      {col.items.map((item: string) => (
        <div key={item} className="flex items-center gap-2 text-xs text-zinc-300">
          <div className={clsx("w-1 h-1 rounded-full shrink-0", col.color === "sky" ? "bg-sky-500" : "bg-violet-500")} />
          {item}
        </div>
      ))}
    </div>
  );
  return (
    <div className="flex flex-col justify-center h-full px-8 md:px-14 gap-5">
      <h2 className="text-3xl md:text-4xl font-bold text-white" style={SERIF}>{s.title}</h2>
      <div className="flex gap-4">{side(s.left)}{side(s.right)}</div>
    </div>
  );
}

function SlideGraph({ s }: { s: Slide }) {
  const pts: [number, number][] = [[30, 120], [90, 60], [140, 60], [200, 130], [250, 130]];
  const poly = pts.map(([x, y]) => `${x},${y}`).join(" ");
  return (
    <div className="flex flex-col justify-center h-full px-8 md:px-14 gap-4">
      <h2 className="text-3xl font-bold text-white" style={SERIF}>{s.title}</h2>
      <div className="flex gap-6 items-center">
        <div className="flex-1">
          <svg viewBox="0 0 290 175" className="w-full" style={{ maxHeight: 190 }}>
            {[0, 44, 88, 132, 175].map(y => <line key={y} x1="30" y1={y} x2="285" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />)}
            {[30, 85, 140, 195, 250].map(x => <line key={x} x1={x} y1="0" x2={x} y2="175" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />)}
            <line x1="30" y1="175" x2="285" y2="175" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
            <line x1="30" y1="0" x2="30" y2="175" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
            <line x1="30" y1="120" x2="285" y2="120" stroke="rgba(124,77,255,0.2)" strokeWidth="1" strokeDasharray="4 3" />
            <text x="157" y="192" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="8.5">Time (s)</text>
            <text x="12" y="88" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="8.5" transform="rotate(-90 12 88)">Displacement (m)</text>
            <polyline points={poly} fill="none" stroke="#7c4dff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.5" fill="#7c4dff" />)}
          </svg>
        </div>
        <div className="w-36 shrink-0 space-y-2.5">
          {(s.rules as string[]).map(r => (
            <div key={r} className="flex items-start gap-2 text-[11px] text-zinc-400">
              <div className="w-1 h-1 rounded-full bg-violet-500 mt-1.5 shrink-0" />
              {r}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SlideProblems({ s }: { s: Slide }) {
  return (
    <div className="flex flex-col justify-center h-full px-8 md:px-14 gap-5">
      <h2 className="text-3xl font-bold text-white" style={SERIF}>{s.title}</h2>
      <div className="space-y-3">
        {(s.problems as { q: string; hint: string }[]).map((p, i) => (
          <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex items-start gap-3">
              <span className="shrink-0 w-6 h-6 rounded-full bg-violet-500/20 text-violet-400 text-[10px] font-bold flex items-center justify-center">{i + 1}</span>
              <p className="text-zinc-200 text-sm leading-relaxed">{p.q}</p>
            </div>
            <div className="ml-9 flex items-center gap-2 text-[10px] text-zinc-600">
              <span className="font-mono">Hint:</span>
              <span className="text-zinc-500">{p.hint}</span>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-zinc-600 italic ml-1">Not yet covered in class — these will be reviewed next session.</p>
    </div>
  );
}

function renderSlide(s: Slide, voted: number | null, onVote: (i: number) => void) {
  switch (s.type) {
    case "title": return <SlideTitle s={s} />;
    case "definition": return <SlideDefinition s={s} />;
    case "list": return <SlideList s={s} />;
    case "formula": return <SlideFormula s={s} />;
    case "poll": return <SlidePoll s={s} voted={voted} onVote={onVote} />;
    case "comparison": return <SlideComparison s={s} />;
    case "graph": return <SlideGraph s={s} />;
    case "problems": return <SlideProblems s={s} />;
    default: return null;
  }
}

// ── Main Component ───────────────────────────────────────────────────────────
export function LessonDetail() {
  const [slideIdx, setSlideIdx] = useState(3);
  const [tab, setTab] = useState<SidePanelTab>("questions");
  const [bookmarks, setBookmarks] = useState<Set<number>>(new Set([1, 3]));
  const [votedPoll, setVotedPoll] = useState<number | null>(null);
  const [peerQs, setPeerQs] = useState<PeerQuestion[]>(INIT_PEER_QUESTIONS);
  const [input, setInput] = useState("");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [elapsed, setElapsed] = useState(3124);
  const [showWBHistory, setShowWBHistory] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const s = SLIDES[slideIdx];
    if (s.hasPoll) setTab("poll");
    else if ((s.voiceNotes as VoiceNote[]).length > 0) setTab("voice");
    else setTab("questions");
  }, [slideIdx]);

  const current = SLIDES[slideIdx];
  const isBookmarked = bookmarks.has(slideIdx);
  const totalPace = SLIDES.reduce((a, s) => a + (s.paceSeconds as number), 0);
  const elapsedPace = SLIDES.slice(0, slideIdx + 1).reduce((a, s) => a + (s.paceSeconds as number), 0);

  const goTo = (n: number) => { if (n >= 0 && n < SLIDES.length) setSlideIdx(n); };

  const toggleBookmark = () => {
    setBookmarks(prev => { const next = new Set(prev); if (next.has(slideIdx)) next.delete(slideIdx); else next.add(slideIdx); return next; });
  };

  const upvote = (id: number) => setPeerQs(prev => prev.map(q => q.id === id ? { ...q, votes: q.votes + 1 } : q));

  const sendQuestion = () => {
    if (!input.trim()) return;
    setPeerQs(prev => [...prev, { id: Date.now(), author: "You", initials: "ME", text: input, slide: slideIdx, time: "Now", votes: 0, answered: false, answer: null }]);
    setInput("");
  };

  const sortedQs = [...peerQs].sort((a, b) => b.votes - a.votes);

  const TABS: { id: SidePanelTab; label: string; Icon: typeof MessageSquare }[] = [
    { id: "questions", label: "Q&A", Icon: MessageSquare },
    { id: "voice", label: "Voice", Icon: Headphones },
    { id: "bookmarks", label: "Saved", Icon: Bookmark },
    { id: "poll", label: "Poll", Icon: BarChart3 },
  ];

  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ fontFamily: "'Manrope', sans-serif", background: "#07070f", color: "#e8e6f0" }}>

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="h-14 flex items-center justify-between px-4 lg:px-6 border-b shrink-0 z-30" style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(7,7,15,0.9)", backdropFilter: "blur(12px)" }}>
        <div className="flex items-center gap-3">
          <Link to="/lessons" className="w-8 h-8 rounded-full flex items-center justify-center transition-colors" style={{ background: "rgba(255,255,255,0.05)" }}>
            <ChevronLeft size={18} />
          </Link>
          <div>
            <h1 className="text-sm font-semibold text-white leading-tight">Kinematics & Motion</h1>
            <p className="text-[10px] text-zinc-500" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{SESSION.subject} · Slide {slideIdx + 1} / {SLIDES.length}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Whiteboard history */}
          <button onClick={() => setShowWBHistory(v => !v)} className={clsx("hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors", showWBHistory ? "bg-violet-500/20 text-violet-300" : "text-zinc-500 hover:text-zinc-300")} style={{ background: showWBHistory ? undefined : "rgba(255,255,255,0.04)" }}>
            <History size={12} />
            Whiteboard
          </button>

          {/* Annotations */}
          <button onClick={() => setShowAnnotations(v => !v)} className={clsx("hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors", showAnnotations ? "text-amber-400" : "text-zinc-500 hover:text-zinc-300")} style={{ background: showAnnotations ? "rgba(245,158,11,0.12)" : "rgba(255,255,255,0.04)" }}>
            {showAnnotations ? <Eye size={12} /> : <EyeOff size={12} />}
            Notes
          </button>

          {/* Live badge */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs" style={{ background: "rgba(16,185,129,0.08)", borderColor: "rgba(16,185,129,0.2)", color: "#6ee7b7" }}>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{SESSION.startTime}</span>
            <span className="text-zinc-700">·</span>
            <Users size={10} className="text-zinc-500" />
            <span className="text-zinc-400">{SESSION.liveStudents}</span>
          </div>

          {/* Timer */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs" style={{ background: "rgba(255,255,255,0.04)", fontFamily: "'JetBrains Mono', monospace" }}>
            <Clock size={11} className="text-zinc-600" />
            <span className="text-zinc-300">{fmt(elapsed)}</span>
          </div>
        </div>
      </header>

      {/* ── Main ────────────────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Slide area */}
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          <div className="flex-1 p-3 md:p-5 flex items-center justify-center overflow-hidden">
            <div className="relative w-full max-w-4xl" style={{ aspectRatio: "16/9" }}>

              {/* Canvas */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border" style={{ background: "#0f0f1a", borderColor: "rgba(255,255,255,0.07)" }}>

                {/* Interruption banner */}
                {current.hasInterruption && (
                  <div className="absolute top-0 left-0 right-0 z-30 flex items-center gap-2 px-4 py-2 border-b" style={{ background: "rgba(249,115,22,0.15)", borderColor: "rgba(249,115,22,0.3)" }}>
                    <AlertTriangle size={12} className="text-orange-400 shrink-0" />
                    <p className="text-orange-300 text-[11px] font-medium">{current.interruptionNote}</p>
                  </div>
                )}

                {/* Annotation overlay */}
                {showAnnotations && current.annotation && <AnnotationTag a={current.annotation as Annotation} />}

                {/* Bookmark button */}
                <button onClick={toggleBookmark} className={clsx("absolute top-3 right-3 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-all", isBookmarked ? "text-violet-300" : "text-zinc-600 hover:text-zinc-400")} style={{ background: isBookmarked ? "rgba(124,77,255,0.25)" : "rgba(0,0,0,0.5)" }}>
                  {isBookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                </button>

                {/* Voice note indicator */}
                {(current.voiceNotes as VoiceNote[]).length > 0 && (
                  <button onClick={() => setTab("voice")} className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors" style={{ background: "rgba(124,77,255,0.18)", borderColor: "rgba(124,77,255,0.3)", color: "#c4b5fd" }}>
                    <Headphones size={11} />
                    {(current.voiceNotes as VoiceNote[]).length} voice note{(current.voiceNotes as VoiceNote[]).length > 1 ? "s" : ""}
                  </button>
                )}

                {/* Whiteboard history overlay */}
                {showWBHistory && (
                  <div className="absolute inset-0 z-25 flex flex-col" style={{ background: "rgba(7,7,15,0.92)", backdropFilter: "blur(8px)" }}>
                    <div className="flex items-center justify-between px-5 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
                      <div className="flex items-center gap-2">
                        <History size={14} className="text-violet-400" />
                        <span className="text-sm font-semibold text-white">Whiteboard History</span>
                      </div>
                      <button onClick={() => setShowWBHistory(false)} className="text-zinc-500 hover:text-zinc-300 text-xs">Close</button>
                    </div>
                    <div className="flex-1 p-4 flex items-center justify-around gap-4 overflow-x-auto">
                      {WHITEBOARD_SNAPS.map(wb => (
                        <div key={wb.id} className="flex flex-col items-center gap-2 shrink-0">
                          <div className="w-32 h-20 rounded-xl overflow-hidden border border-white/10 relative" style={{ background: `linear-gradient(135deg, ${wb.colors[0]}22, ${wb.colors[1]}22)` }}>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <svg width="80" height="45" viewBox="0 0 80 45">
                                <path d={`M5,35 Q20,10 40,20 Q60,30 75,5`} fill="none" stroke={wb.colors[0]} strokeWidth="1.5" strokeLinecap="round" />
                                <circle cx="40" cy="20" r="3" fill={wb.colors[1]} />
                                <line x1="40" y1="0" x2="40" y2="45" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                                <line x1="0" y1="22" x2="80" y2="22" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                              </svg>
                            </div>
                          </div>
                          <span className="text-[10px] text-zinc-400 text-center max-w-[128px] leading-tight">{wb.label}</span>
                          <span className="text-[9px] text-zinc-600" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{wb.timestamp}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Slide content */}
                <div className="w-full h-full">
                  {renderSlide(current, votedPoll, setVotedPoll)}
                </div>
              </div>
            </div>
          </div>

          {/* Nav + Pacing bar */}
          <div className="shrink-0 px-4 md:px-6 pb-4 space-y-3">
            {/* Slide dots */}
            <div className="flex items-center justify-center gap-2">
              <button onClick={() => goTo(slideIdx - 1)} disabled={slideIdx === 0} className="w-7 h-7 rounded-full flex items-center justify-center disabled:opacity-25 transition-colors" style={{ background: "rgba(255,255,255,0.05)" }}>
                <ChevronLeft size={14} />
              </button>
              <div className="flex items-center gap-1.5">
                {SLIDES.map((s, i) => (
                  <button key={s.id} onClick={() => goTo(i)} title={s.title as string}
                    className={clsx("rounded-full transition-all duration-200 cursor-pointer", i === slideIdx ? "w-5 h-2 bg-violet-400" : s.hasInterruption ? "w-2 h-2 bg-orange-500/60 hover:bg-orange-400" : bookmarks.has(i) ? "w-2 h-2 bg-violet-400/50 hover:bg-violet-400" : "w-2 h-2 bg-zinc-700 hover:bg-zinc-500")}
                  />
                ))}
              </div>
              <button onClick={() => goTo(slideIdx + 1)} disabled={slideIdx === SLIDES.length - 1} className="w-7 h-7 rounded-full flex items-center justify-center disabled:opacity-25 transition-colors" style={{ background: "rgba(255,255,255,0.05)" }}>
                <ChevronRight size={14} />
              </button>
            </div>

            {/* Pacing timeline */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[9px] text-zinc-700" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                <span>class pacing</span>
                <span>{fmt(elapsedPace)} / {fmt(totalPace)}</span>
              </div>
              <div className="flex gap-[2px] h-1.5 rounded-full overflow-hidden">
                {SLIDES.map((s, i) => {
                  const pct = (s.paceSeconds as number) > 0 ? ((s.paceSeconds as number) / totalPace) * 100 : 1.2;
                  return (
                    <div key={s.id} className="rounded-sm cursor-pointer transition-all duration-500"
                      style={{ width: `${pct}%`, background: s.hasInterruption ? "rgba(249,115,22,0.7)" : i < slideIdx ? "rgba(124,77,255,0.5)" : i === slideIdx ? "#7c4dff" : "rgba(255,255,255,0.06)" }}
                      onClick={() => goTo(i)} title={`${s.title} · ${fmt(s.paceSeconds as number)}`}
                    />
                  );
                })}
              </div>
              <div className="flex items-center gap-3 text-[9px] text-zinc-700">
                <span className="flex items-center gap-1"><span className="inline-block w-2 h-1 rounded-full bg-violet-500/50" />completed</span>
                <span className="flex items-center gap-1"><span className="inline-block w-2 h-1 rounded-full" style={{ background: "rgba(249,115,22,0.7)" }} />interrupted</span>
                <span className="flex items-center gap-1"><span className="inline-block w-2 h-1 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }} />upcoming</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Side Panel ──────────────────────────────────────────────────── */}
        <aside className="hidden lg:flex flex-col w-72 xl:w-80 border-l shrink-0" style={{ borderColor: "rgba(255,255,255,0.05)", background: "#0a0a14" }}>

          {/* Tab bar */}
          <div className="flex border-b shrink-0" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            {TABS.map(({ id, label, Icon }) => (
              <button key={id} onClick={() => setTab(id)}
                className={clsx("flex-1 flex flex-col items-center py-3 gap-1 text-[10px] font-semibold transition-colors border-b-2", tab === id ? "text-violet-400 border-violet-500" : "text-zinc-600 border-transparent hover:text-zinc-400")}
              >
                <Icon size={13} />
                {label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">

            {/* ── Q&A tab ── */}
            {tab === "questions" && (
              <div className="p-3 space-y-2">
                <div className="flex items-center justify-between px-1 py-1">
                  <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold">Peer Questions ({peerQs.length})</p>
                  <div className="flex items-center gap-1 text-[10px] text-zinc-700">
                    <Radio size={9} className="text-emerald-500" />
                    <span>moderated</span>
                  </div>
                </div>
                {sortedQs.map(q => (
                  <div key={q.id} className={clsx("p-3 rounded-xl border space-y-2 transition-colors", q.slide === slideIdx ? "border-violet-500/25" : "border-white/5")} style={{ background: q.slide === slideIdx ? "rgba(124,77,255,0.06)" : "rgba(255,255,255,0.02)" }}>
                    <div className="flex items-start gap-2">
                      <div className="w-6 h-6 rounded-full text-[9px] font-bold flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.06)", color: "#a0a0c0" }}>{q.initials}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] text-zinc-300 leading-relaxed">{q.text}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[9px] text-zinc-600" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{q.author} · {q.time}</span>
                          {q.slide === slideIdx && <span className="text-[9px] text-violet-500">this slide</span>}
                        </div>
                      </div>
                    </div>
                    {q.answered && q.answer && (
                      <div className="ml-8 p-2 rounded-lg text-[11px] text-emerald-300 leading-relaxed border" style={{ background: "rgba(16,185,129,0.08)", borderColor: "rgba(16,185,129,0.2)" }}>{q.answer}</div>
                    )}
                    <div className="flex items-center justify-between ml-8">
                      <button onClick={() => upvote(q.id)} className="flex items-center gap-1 text-[10px] text-zinc-600 hover:text-violet-400 transition-colors">
                        <ThumbsUp size={9} />{q.votes}
                      </button>
                      {q.answered
                        ? <span className="text-[9px] text-emerald-500 flex items-center gap-1"><Check size={9} />Answered</span>
                        : <span className="text-[9px] text-zinc-700">Awaiting answer</span>
                      }
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ── Voice tab ── */}
            {tab === "voice" && (
              <div className="p-3 space-y-3">
                <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold px-1 pt-1">This slide</p>
                {(current.voiceNotes as VoiceNote[]).length === 0 ? (
                  <div className="flex flex-col items-center py-8 gap-2 text-center">
                    <Mic size={22} className="text-zinc-700" />
                    <p className="text-xs text-zinc-600">No voice notes for this slide</p>
                  </div>
                ) : (
                  (current.voiceNotes as VoiceNote[]).map(vn => (
                    <div key={vn.id} className="p-3 rounded-xl border space-y-2.5" style={{ background: "rgba(255,255,255,0.025)", borderColor: "rgba(255,255,255,0.07)" }}>
                      <div className="flex items-center gap-2">
                        <button onClick={() => setPlayingId(playingId === vn.id ? null : vn.id)} className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors" style={{ background: "rgba(124,77,255,0.2)", color: "#c4b5fd" }}>
                          {playingId === vn.id ? <Pause size={13} /> : <Play size={13} />}
                        </button>
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] text-zinc-200 font-semibold truncate">{vn.label}</p>
                          <p className="text-[9px] text-zinc-600" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{SESSION.teacher} · {vn.timestamp}</p>
                        </div>
                        <span className="text-[10px] text-zinc-500 shrink-0" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{vn.duration}</span>
                      </div>
                      <Waveform active={playingId === vn.id} />
                    </div>
                  ))
                )}

                {/* Whiteboard snapshots */}
                <div className="pt-3 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                  <div className="flex items-center justify-between mb-2 px-1">
                    <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold">Whiteboard snapshots</p>
                    <span className="text-[9px] text-zinc-700">scroll back any time</span>
                  </div>
                  {WHITEBOARD_SNAPS.map(wb => (
                    <button key={wb.id} onClick={() => setShowWBHistory(true)} className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-white/5 transition-colors text-left">
                      <div className="w-10 h-7 rounded-md shrink-0 border border-white/10" style={{ background: `linear-gradient(135deg, ${wb.colors[0]}33, ${wb.colors[1]}33)` }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] text-zinc-400 truncate">{wb.label}</p>
                        <p className="text-[9px] text-zinc-700" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{wb.timestamp}</p>
                      </div>
                      <History size={10} className="text-zinc-700 shrink-0" />
                    </button>
                  ))}
                </div>

                {/* All slides with voice notes */}
                <div className="pt-3 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                  <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold px-1 mb-2">All voice notes</p>
                  {SLIDES.filter(s => (s.voiceNotes as VoiceNote[]).length > 0).map(s => (
                    <button key={s.id} onClick={() => goTo(s.id as number)} className={clsx("w-full flex items-center gap-2 p-2 rounded-lg text-left transition-colors", s.id === slideIdx ? "text-violet-400" : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5")}>
                      <Volume2 size={10} />
                      <span className="text-[11px] flex-1 truncate">{s.title as string}</span>
                      <span className="text-[9px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{(s.voiceNotes as VoiceNote[]).length}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ── Bookmarks tab ── */}
            {tab === "bookmarks" && (
              <div className="p-3 space-y-2">
                <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold px-1 pt-1">Your bookmarks ({bookmarks.size})</p>
                {bookmarks.size === 0 ? (
                  <div className="flex flex-col items-center py-10 gap-2 text-center">
                    <Star size={22} className="text-zinc-700" />
                    <p className="text-xs text-zinc-600">No bookmarks yet</p>
                    <p className="text-[10px] text-zinc-700">Tap ★ on any slide to save it</p>
                  </div>
                ) : (
                  Array.from(bookmarks).map(idx => {
                    const s = SLIDES[idx];
                    return (
                      <button key={idx} onClick={() => goTo(idx)} className={clsx("w-full p-3 rounded-xl border text-left transition-all", idx === slideIdx ? "border-violet-500/30" : "border-white/7 hover:bg-white/5")} style={{ background: idx === slideIdx ? "rgba(124,77,255,0.08)" : "rgba(255,255,255,0.02)" }}>
                        <div className="flex items-center gap-2">
                          <BookmarkCheck size={12} className="text-violet-400 shrink-0" />
                          <div>
                            <p className="text-xs text-zinc-200 font-medium">{s.title as string}</p>
                            <p className="text-[9px] text-zinc-600" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Slide {idx + 1} · {fmt(s.paceSeconds as number)} spent</p>
                          </div>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            )}

            {/* ── Poll tab ── */}
            {tab === "poll" && (
              <div className="p-3 space-y-4">
                {SLIDES.filter(s => s.hasPoll).map(s => (
                  <div key={s.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-zinc-200 font-semibold leading-snug">{s.question as string}</p>
                      {(s.id as number) !== slideIdx && (
                        <button onClick={() => goTo(s.id as number)} className="text-[10px] text-violet-400 shrink-0 ml-2">View slide</button>
                      )}
                    </div>
                    {(s.options as string[]).map((opt, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-[10px]">
                          <span className={clsx("truncate pr-2", i === (s.correctIndex as number) ? "text-emerald-400" : "text-zinc-500")}>{opt}</span>
                          <span className="text-zinc-400 shrink-0" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{(s.results as number[])[i]}%</span>
                        </div>
                        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(s.results as number[])[i]}%`, background: i === (s.correctIndex as number) ? "#10b981" : "rgba(255,255,255,0.12)" }} />
                        </div>
                      </div>
                    ))}
                    <div className="flex items-center gap-1.5 text-[9px] text-zinc-700" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      <Users size={9} />
                      <span>{SESSION.liveStudents} responses · anonymous</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Question input */}
          {tab === "questions" && (
            <div className="shrink-0 p-3 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl border transition-colors" style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.07)" }}>
                <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendQuestion()} placeholder="Ask the class a question..." className="flex-1 bg-transparent text-xs text-zinc-300 placeholder:text-zinc-700 outline-none" />
                <button onClick={sendQuestion} disabled={!input.trim()} className="w-6 h-6 rounded-lg flex items-center justify-center transition-colors disabled:opacity-25" style={{ background: "rgba(124,77,255,0.2)", color: "#c4b5fd" }}>
                  <Send size={11} />
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
