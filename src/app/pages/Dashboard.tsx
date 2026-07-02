import { Link } from "react-router";
import { Camera, TrendingUp, Clock, ChevronRight, PlayCircle, Quote } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import streakIcon from "@/imports/streak_.jpeg";

const QUOTES = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Education is the most powerful weapon you can use to change the world.", author: "Nelson Mandela" },
  { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "The more that you read, the more things you will know.", author: "Dr. Seuss" },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

const STREAK_COUNT = 12;

export function Dashboard() {
  const quote = QUOTES[new Date().getDay() % QUOTES.length];

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-8">

      {/* Header row — greeting left, streak right */}
      <header className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{getGreeting()}, Aarav.</h1>
            <p className="text-zinc-400 text-lg">Ready to level up today?</p>
          </div>

          {/* Streak badge — top right, compact */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-2xl border border-orange-500/25 bg-orange-500/8 shrink-0 mt-1">
            <ImageWithFallback
              src={streakIcon}
              alt="streak flame"
              className="w-7 h-7 rounded-full object-cover shrink-0"
            />
            <div className="text-right leading-tight">
              <p className="text-base font-extrabold text-orange-400 leading-none">{STREAK_COUNT}</p>
              <p className="text-[10px] text-orange-300/70 font-medium leading-none mt-0.5">day streak</p>
            </div>
          </div>
        </div>

        {/* Motivational quote */}
        <div className="flex items-start gap-3 p-4 rounded-2xl border border-violet-500/20 bg-violet-500/5">
          <Quote size={18} className="text-violet-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-zinc-200 text-sm leading-relaxed italic">"{quote.text}"</p>
            <p className="text-zinc-500 text-xs mt-1 font-medium">— {quote.author}</p>
          </div>
        </div>
      </header>

      {/* Drop In */}
      <section>
        <Link
          to="/submit"
          className="group relative flex flex-col md:flex-row items-center justify-between p-6 md:p-8 rounded-3xl bg-gradient-to-br from-violet-900/40 to-zinc-900 border border-violet-500/20 overflow-hidden hover:border-violet-500/50 transition-colors"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/3 group-hover:bg-violet-500/20 transition-all duration-500" />
          <div className="flex items-center gap-6 z-10 w-full md:w-auto">
            <div className="w-16 h-16 rounded-2xl bg-violet-500/20 flex items-center justify-center border border-violet-500/30 text-violet-400 shrink-0 shadow-[0_0_15px_rgba(124,77,255,0.2)]">
              <Camera size={32} />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-400 text-[10px] font-bold tracking-wider uppercase">Drop In</span>
              </div>
              <h2 className="text-xl font-semibold text-zinc-100">Got a doubt? Snap it.</h2>
              <p className="text-zinc-400 text-sm md:text-base">Instant AI grading &amp; feedback sent directly to your teacher.</p>
            </div>
          </div>
          <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-zinc-800 text-zinc-400 group-hover:bg-violet-500 group-hover:text-white transition-all z-10">
            <ChevronRight />
          </div>
        </Link>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* LessonLoop */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Clock className="text-blue-400" size={20} />
              LessonLoop
            </h3>
            <Link to="/lessons" className="text-sm text-zinc-400 hover:text-zinc-200 flex items-center gap-1">
              View all <ChevronRight size={16} />
            </Link>
          </div>
          <Link
            to="/lessons/1"
            className="block p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:bg-zinc-800/50 transition-colors group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="px-3 py-1 text-xs font-medium bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
                Physics · Chapter 4
              </div>
              <PlayCircle size={20} className="text-zinc-500 group-hover:text-blue-400 transition-colors" />
            </div>
            <h4 className="text-lg font-medium text-zinc-100 mb-2">Kinematics &amp; Motion</h4>
            <div className="w-full bg-zinc-800 rounded-full h-1.5 mb-2 overflow-hidden">
              <div className="bg-blue-500 h-1.5 rounded-full w-[65%]" />
            </div>
            <p className="text-xs text-zinc-500">65% completed · Last: Speed vs. Velocity</p>
          </Link>
        </section>

        {/* Progress Path */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="text-green-400" size={20} />
              Progress Path
            </h3>
            <Link to="/growth" className="text-sm text-zinc-400 hover:text-zinc-200 flex items-center gap-1">
              Full stats <ChevronRight size={16} />
            </Link>
          </div>
          <div className="p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800 space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-zinc-800/50 rounded-xl p-3 md:p-4 text-center">
                <div className="text-xl md:text-2xl font-bold text-green-400">89%</div>
                <div className="text-xs text-zinc-500 mt-1">Avg. Accuracy</div>
              </div>
              <div className="flex-1 bg-zinc-800/50 rounded-xl p-3 md:p-4 text-center">
                {/* Streak repeated inline with the same image for consistency */}
                <div className="flex items-center justify-center gap-1.5">
                  <ImageWithFallback src={streakIcon} alt="streak" className="w-5 h-5 rounded-full object-cover" />
                  <span className="text-xl md:text-2xl font-bold text-orange-400">{STREAK_COUNT}</span>
                </div>
                <div className="text-xs text-zinc-500 mt-1">Day Streak</div>
              </div>
              <div className="flex-1 bg-zinc-800/50 rounded-xl p-3 md:p-4 text-center">
                <div className="text-xl md:text-2xl font-bold text-blue-400">96%</div>
                <div className="text-xs text-zinc-500 mt-1">Attendance</div>
              </div>
            </div>
            <p className="text-sm text-zinc-400 text-center italic">
              "You're in the top 10% of consistent learners this week. Keep it up!"
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
