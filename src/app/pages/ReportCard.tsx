import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from "recharts";
import { Download, Award, TrendingUp, BookOpen, User, Star, PenTool } from "lucide-react";
import { clsx } from "clsx";

// --- Data ---
const reportData = {
  student: {
    name: "Aarav Mehta",
    grade: "10th Grade",
    term: "Term 3 (Final)",
    rollNo: "24",
    overallPercentage: 88.6,
    result: "Distinction",
    overallGrade: "A"
  },
  subjects: [
    { name: "Physics", theory: 72, internal: 19, total: 91, grade: "A1", maxTheory: 80, maxInternal: 20 },
    { name: "Biology", theory: 68, internal: 16, total: 84, grade: "A2", maxTheory: 80, maxInternal: 20 },
    { name: "Maths", theory: 76, internal: 20, total: 96, grade: "A1", maxTheory: 80, maxInternal: 20 },
    { name: "English", theory: 71, internal: 18, total: 89, grade: "A2", maxTheory: 80, maxInternal: 20 },
    { name: "Chemistry", theory: 65, internal: 18, total: 83, grade: "B1", maxTheory: 80, maxInternal: 20 },
  ],
  remarks: [
    { subject: "Physics", teacher: "Mr. Arjun Sharma", comment: "Aarav has shown exceptional understanding of core concepts. Could participate more during lab sessions." },
    { subject: "Biology", teacher: "Dr. Rajan Mehta", comment: "Good progress. Needs to focus a bit more on diagrammatic representations." },
    { subject: "Maths", teacher: "Ms. Preethi Nair", comment: "Outstanding performance! Problem-solving speed is commendable." },
    { subject: "English", teacher: "Mrs. Sunita Rao", comment: "Creative writing skills have improved significantly. Keep reading diverse literature." },
    { subject: "Chemistry", teacher: "Mr. Vikram Singh", comment: "Solid grasp of organic chemistry, but needs to revise physical chemistry concepts." },
  ],
  classTeacherRemark: "Aarav has been a consistent and dedicated student throughout the term. Keep up the excellent work!"
};

const COLORS = ['#7c4dff', '#3b82f6', '#10b981', '#f59e0b', '#f43f5e'];

// --- Helper Components ---
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-900 border border-zinc-700 p-3 rounded-lg shadow-xl">
        <p className="text-zinc-200 font-semibold mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={`tooltip-${index}-${entry.name}`} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: <span className="font-bold">{entry.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// --- Main Page ---
export function ReportCard() {
  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-8 pb-24 md:pb-10 overflow-x-hidden">
      
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white flex items-center gap-3">
            <Award className="text-violet-400" size={32} />
            Academic Report
          </h1>
          <p className="text-zinc-400 text-sm md:text-base">Comprehensive performance breakdown for {reportData.student.term}.</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-semibold transition-colors border border-zinc-700">
          <Download size={16} />
          Download PDF
        </button>
      </header>

      {/* Summary Banner */}
      <div className="p-6 rounded-3xl border border-zinc-800 flex flex-col md:flex-row gap-6 items-center justify-between" style={{ background: "linear-gradient(135deg, rgba(124,77,255,0.1), rgba(14,14,26,1))" }}>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="w-16 h-16 rounded-full bg-violet-500/20 border-2 border-violet-500/30 flex items-center justify-center text-xl font-bold text-violet-400 shrink-0">
            {reportData.student.overallGrade}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{reportData.student.name}</h2>
            <p className="text-zinc-400 text-sm">{reportData.student.grade} • Roll No: {reportData.student.rollNo}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full md:w-auto mt-4 md:mt-0">
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1">Percentage</p>
            <p className="text-3xl font-bold text-emerald-400">{reportData.student.overallPercentage}%</p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1">Result</p>
            <p className="text-3xl font-bold text-blue-400">{reportData.student.result}</p>
          </div>
          <div className="col-span-2 md:col-span-1 hidden md:block">
            <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1">Total Score</p>
            <p className="text-3xl font-bold text-white">443<span className="text-xl text-zinc-500">/500</span></p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Marks Breakdown Chart */}
        <div className="p-5 rounded-3xl bg-zinc-900/50 border border-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-200 mb-6 flex items-center gap-2">
            <BarChart className="text-violet-400" size={18} />
            Theory vs Internal Marks
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer key="rc-bar" id="rc-bar" width="100%" height="100%">
              <BarChart key="bar-chart" id="marks-bar-chart" data={reportData.subjects} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="name" stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '12px', color: '#a1a1aa' }} />
                <Bar dataKey="theory" name="Theory (80)" stackId="a" fill="#7c4dff" radius={[0, 0, 4, 4]} />
                <Bar dataKey="internal" name="Internals (20)" stackId="a" fill="#22d3ee" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Score Distribution Chart */}
        <div className="p-5 rounded-3xl bg-zinc-900/50 border border-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-200 mb-2 flex items-center gap-2">
            <PieChart className="text-emerald-400" size={18} />
            Score Distribution
          </h3>
          <p className="text-xs text-zinc-500 mb-4">Total Marks contribution by subject</p>
          <div className="h-64 w-full relative">
            <ResponsiveContainer key="rc-pie" id="rc-pie" width="100%" height="100%">
              <PieChart key="pie-chart" id="score-pie-chart">
                <Pie
                  data={reportData.subjects}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="total"
                  nameKey="name"
                  stroke="none"
                >
                  {reportData.subjects.map((entry, index) => (
                    <Cell key={`pie-cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            {/* Center text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-4">
              <span className="text-3xl font-bold text-white">443</span>
              <span className="text-xs text-zinc-500">Total Marks</span>
            </div>
          </div>
        </div>

      </div>

      {/* Radar Chart & Detailed Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Radar Chart */}
        <div className="p-5 rounded-3xl bg-zinc-900/50 border border-zinc-800 lg:col-span-1 flex flex-col">
          <h3 className="text-lg font-semibold text-zinc-200 mb-2 flex items-center gap-2">
            <TrendingUp className="text-blue-400" size={18} />
            Skill Balance
          </h3>
          <p className="text-xs text-zinc-500 mb-4">Performance across all disciplines</p>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer key="rc-radar" id="rc-radar" width="100%" height="100%">
              <RadarChart key="radar-chart" id="skills-radar-chart" cx="50%" cy="50%" outerRadius="70%" data={reportData.subjects}>
                <PolarGrid stroke="#3f3f46" />
                <PolarAngleAxis dataKey="name" tick={{ fill: '#a1a1aa', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Score" dataKey="total" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Grades Table */}
        <div className="p-5 rounded-3xl bg-zinc-900/50 border border-zinc-800 lg:col-span-2 overflow-hidden flex flex-col">
          <h3 className="text-lg font-semibold text-zinc-200 mb-6 flex items-center gap-2">
            <BookOpen className="text-amber-400" size={18} />
            Marks Breakdown
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-500">
                  <th className="pb-3 font-semibold pl-2">Subject</th>
                  <th className="pb-3 font-semibold text-center">Theory / 80</th>
                  <th className="pb-3 font-semibold text-center">Internal / 20</th>
                  <th className="pb-3 font-semibold text-center">Total / 100</th>
                  <th className="pb-3 font-semibold text-center pr-2">Grade</th>
                </tr>
              </thead>
              <tbody>
                {reportData.subjects.map((sub, idx) => (
                  <tr key={sub.name} className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/20 transition-colors">
                    <td className="py-4 pl-2 font-medium text-zinc-200">{sub.name}</td>
                    <td className="py-4 text-center">
                      <span className="text-zinc-300 font-semibold">{sub.theory}</span>
                    </td>
                    <td className="py-4 text-center">
                      <span className="text-cyan-400 font-semibold">{sub.internal}</span>
                    </td>
                    <td className="py-4 text-center">
                      <span className="text-white font-bold">{sub.total}</span>
                    </td>
                    <td className="py-4 pr-2 text-center">
                      <span className="inline-flex items-center justify-center px-2 py-1 rounded-lg text-xs font-bold bg-zinc-800 text-zinc-300 border border-zinc-700">
                        {sub.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Teacher Remarks */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2 pl-2">
          <PenTool className="text-violet-400" size={20} />
          Teacher's Remarks
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reportData.remarks.map((remark) => (
            <div key={`remark-${remark.subject}`} className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-bold text-zinc-200">{remark.subject}</p>
                  <p className="text-xs text-zinc-500">{remark.teacher}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-400">
                  {remark.teacher.split(' ').map(n => n[0]).join('').substring(0,2)}
                </div>
              </div>
              <p className="text-sm text-zinc-400 italic leading-relaxed">"{remark.comment}"</p>
            </div>
          ))}
        </div>

        {/* Class Teacher Remark */}
        <div className="mt-4 p-5 rounded-2xl border border-violet-500/30 bg-violet-500/10 flex gap-4 items-start">
          <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center shrink-0">
            <Star className="text-violet-400" size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-violet-300">Class Teacher's Final Remark</p>
            <p className="text-sm text-zinc-300 mt-1">"{reportData.classTeacherRemark}"</p>
          </div>
        </div>
      </div>

    </div>
  );
}