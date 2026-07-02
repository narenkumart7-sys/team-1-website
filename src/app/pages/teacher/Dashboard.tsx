import React from 'react';
import { Link } from 'react-router';
import { useAppContext } from '../../context/AppContext';
import { Users, BookOpen, TrendingUp, AlertCircle, Search, Filter } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'motion/react';

const mockChartData = [
  { name: 'Mon', avgScore: 78 },
  { name: 'Tue', avgScore: 82 },
  { name: 'Wed', avgScore: 79 },
  { name: 'Thu', avgScore: 85 },
  { name: 'Fri', avgScore: 89 },
];

export const TeacherDashboard: React.FC = () => {
  const { submissions } = useAppContext();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Teacher Overview</h1>
        <p className="text-zinc-400">Monitor class progress and review AI-flagged submissions.</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard icon={<Users />} label="Total Students" value="32" />
        <StatCard icon={<BookOpen />} label="Submissions Today" value={submissions.length.toString()} highlight />
        <StatCard icon={<TrendingUp />} label="Class Average" value="84%" />
        <StatCard icon={<AlertCircle />} label="Needs Review" value={submissions.filter(s => s.status === 'needs_review').length.toString()} alert />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Area */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Class Performance Trend</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="name" stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 10', 'dataMax + 10']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#10b981' }}
                />
                <Area type="monotone" dataKey="avgScore" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Needs Review Panel */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col">
          <h2 className="text-xl font-semibold text-white mb-6">Attention Required</h2>
          <div className="flex-1 space-y-4 overflow-y-auto">
            {submissions.filter(s => s.status === 'needs_review').length === 0 ? (
              <div className="text-center text-zinc-500 py-8">No submissions need manual review.</div>
            ) : (
              submissions.filter(s => s.status === 'needs_review').map((sub) => (
                <Link key={sub.id} to={`/teacher/submission/${sub.id}`} className="block">
                  <div className="p-4 bg-zinc-950 border border-zinc-800 hover:border-violet-500/50 rounded-xl transition-colors group">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-white">{sub.studentName}</span>
                      <span className="text-xs bg-violet-500/10 text-violet-400 px-2 py-1 rounded-md border border-violet-500/20">Review</span>
                    </div>
                    <p className="text-sm text-zinc-400 mb-2 truncate">{sub.subject} Homework</p>
                    <p className="text-xs text-zinc-500 line-clamp-2">{sub.feedback}</p>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>

      {/* All Submissions List */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-white">Recent Submissions</h2>
          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
              <input 
                type="text" 
                placeholder="Search students..." 
                className="bg-zinc-950 border border-zinc-800 text-sm text-white rounded-lg pl-9 pr-4 py-2 focus:outline-none focus:border-emerald-500/50"
              />
            </div>
            <button className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 text-zinc-300 px-3 py-2 rounded-lg text-sm hover:bg-zinc-800 transition-colors">
              <Filter size={16} />
              <span>Filter</span>
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-950/50 text-xs uppercase text-zinc-500 border-b border-zinc-800">
                <th className="px-6 py-4 font-medium">Student</th>
                <th className="px-6 py-4 font-medium">Subject</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Score</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {submissions.map((sub, i) => (
                <motion.tr 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={sub.id} 
                  className="hover:bg-zinc-800/20 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400">
                        {sub.studentName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-medium text-white">{sub.studentName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-300">{sub.subject}</td>
                  <td className="px-6 py-4">
                    {sub.status === 'graded' && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><CheckCircle2 size={12}/> Graded</span>}
                    {sub.status === 'needs_review' && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-400 border border-violet-500/20"><AlertCircle size={12}/> Review</span>}
                  </td>
                  <td className="px-6 py-4">
                    {sub.score !== undefined ? (
                      <span className="font-bold text-white">{sub.score}%</span>
                    ) : (
                      <span className="text-zinc-600">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-500">
                    {new Date(sub.timestamp).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link to={`/teacher/submission/${sub.id}`} className="text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors">
                      View details
                    </Link>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode, label: string, value: string, highlight?: boolean, alert?: boolean }> = ({ icon, label, value, highlight, alert }) => (
  <div className={`p-6 rounded-2xl border flex flex-col gap-4 ${
    highlight ? 'bg-emerald-500/10 border-emerald-500/20' : 
    alert ? 'bg-violet-500/10 border-violet-500/20' : 
    'bg-zinc-900 border-zinc-800'
  }`}>
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
      highlight ? 'bg-emerald-500/20 text-emerald-400' : 
      alert ? 'bg-violet-500/20 text-violet-400' : 
      'bg-zinc-800 text-zinc-400'
    }`}>
      {icon}
    </div>
    <div>
      <div className={`text-3xl font-bold mb-1 ${
        highlight ? 'text-emerald-400' : 
        alert ? 'text-violet-400' : 
        'text-white'
      }`}>{value}</div>
      <div className="text-sm text-zinc-500 font-medium">{label}</div>
    </div>
  </div>
);
