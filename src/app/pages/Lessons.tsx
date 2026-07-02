import { Link } from "react-router";
import { PlayCircle, Clock, BookOpen, Repeat2 } from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Kinematics & Motion",
    subject: "Physics",
    chapter: "Chapter 4",
    description: "Displacement, velocity, acceleration, Newton's laws, and energy equivalence.",
    progress: 65,
    lastActive: "2 hours ago",
    totalSlides: 8,
    lastSlide: "Speed vs. Velocity",
    color: "blue",
  },
  {
    id: 2,
    title: "Algebraic Equations",
    subject: "Mathematics",
    chapter: "Chapter 3",
    description: "Linear and quadratic equations, the quadratic formula, and parabola graphs.",
    progress: 55,
    lastActive: "Yesterday",
    totalSlides: 8,
    lastSlide: "The Quadratic Formula",
    color: "violet",
  },
  {
    id: 3,
    title: "Cell Structure & Function",
    subject: "Biology",
    chapter: "Chapter 6",
    description: "Organelles, plant vs animal cells, osmosis, and stages of cell division.",
    progress: 0,
    lastActive: "Not started",
    totalSlides: 8,
    lastSlide: null,
    color: "emerald",
  },
];

const colorMap: Record<string, { badge: string; bar: string; icon: string }> = {
  blue:    { badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",        bar: "bg-blue-500",    icon: "text-blue-400" },
  violet:  { badge: "bg-violet-500/10 text-violet-400 border-violet-500/20",  bar: "bg-violet-500",  icon: "text-violet-400" },
  emerald: { badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", bar: "bg-emerald-500", icon: "text-emerald-400" },
};

export function Lessons() {
  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-8">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <Repeat2 size={28} className="text-violet-400" />
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">LessonLoop</h1>
        </div>
        <p className="text-zinc-400 text-lg">Each lesson is a live canvas — pick up right where class left off.</p>
      </header>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => {
          const c = colorMap[course.color];
          const slidesDone = Math.round((course.progress / 100) * course.totalSlides);
          return (
            <Link
              key={course.id}
              to={`/lessons/${course.id}`}
              className="group flex flex-col p-5 rounded-3xl bg-zinc-900/50 border border-zinc-800 hover:bg-zinc-800/60 hover:border-zinc-700 transition-all duration-200"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="space-y-1">
                  <span className={`inline-block px-3 py-0.5 text-[10px] font-semibold rounded-full border ${c.badge}`}>
                    {course.subject}
                  </span>
                  <p className="text-[10px] text-zinc-600 font-mono">{course.chapter}</p>
                </div>
                <div className={`w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center group-hover:scale-110 transition-transform ${c.icon}`}>
                  <PlayCircle size={22} />
                </div>
              </div>

              <h3 className="text-lg font-bold text-zinc-100 mb-1">{course.title}</h3>
              <p className="text-xs text-zinc-500 leading-relaxed mb-4 flex-1">{course.description}</p>

              <div className="flex items-center gap-1.5 mb-3 text-xs text-zinc-500">
                <BookOpen size={11} />
                {course.progress > 0
                  ? <span>{slidesDone}/{course.totalSlides} slides · Last: <span className="text-zinc-400">{course.lastSlide}</span></span>
                  : <span>{course.totalSlides} slides · Not started yet</span>
                }
              </div>

              <div className="space-y-2 mt-auto">
                <div className="flex justify-between text-xs text-zinc-500">
                  <span className="flex items-center gap-1"><Clock size={11} />{course.lastActive}</span>
                  <span className={course.progress > 0 ? c.icon : "text-zinc-600"}>{course.progress}%</span>
                </div>
                <div className="w-full bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                  <div className={`${c.bar} h-full rounded-full transition-all duration-700`} style={{ width: `${course.progress}%` }} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="p-4 rounded-2xl border border-zinc-800 bg-zinc-900/30 flex items-start gap-3">
        <BookOpen size={16} className="text-violet-400 shrink-0 mt-0.5" />
        <p className="text-xs text-zinc-400 leading-relaxed">
          Each lesson opens as a <span className="text-zinc-200 font-medium">live classroom canvas</span> — teacher annotations, voice notes, peer questions, and polls are all preserved exactly as they were in class. Navigate slides, bookmark key moments, and resume from where class was interrupted.
        </p>
      </div>
    </div>
  );
}
