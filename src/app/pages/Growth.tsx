import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Target, Zap, Trophy, Map } from "lucide-react";

export function Growth() {
  const data = [
    { name: 'Week 1', score: 65 },
    { name: 'Week 2', score: 72 },
    { name: 'Week 3', score: 68 },
    { name: 'Week 4', score: 85 },
    { name: 'Week 5', score: 82 },
    { name: 'Week 6', score: 92 },
  ];

  const stats = [
    { label: "Current Streak", value: "12 Days", icon: Zap, color: "text-amber-400" },
    { label: "Questions Asked", value: "48", icon: Target, color: "text-blue-400" },
    { label: "Avg. Accuracy", value: "89%", icon: Trophy, color: "text-green-400" },
  ];

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-8 pb-24 md:pb-10">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <Map size={28} className="text-violet-400" />
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Progress Path</h1>
        </div>
        <p className="text-zinc-400 text-lg">Your journey from where you started to where you're headed.</p>
      </header>

      {/* Motivational Engine */}
      <section className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-green-900/20 to-zinc-900 border border-green-500/20">
        <h2 className="text-xl font-semibold text-green-400 mb-2 flex items-center gap-2">
          <TrendingUp size={24} />
          You're on fire, Aarav!
        </h2>
        <p className="text-zinc-300">
          Your Physics accuracy has improved by 15% this month. The extra time you spent on the Kinematics slides is really paying off. Keep dropping in those doubts!
        </p>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col items-center justify-center text-center gap-2">
            <stat.icon className={stat.color} size={28} />
            <div className="text-xl md:text-2xl font-bold">{stat.value}</div>
            <div className="text-xs text-zinc-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Live Graph */}
      <section className="p-6 rounded-3xl bg-zinc-900/50 border border-zinc-800 space-y-6">
        <div>
          <h3 className="text-lg font-semibold">Performance Trajectory</h3>
          <p className="text-xs text-zinc-500">Overall score progression over the last 6 weeks.</p>
        </div>

        <div style={{ width: "100%", height: 256 }}>
          <ResponsiveContainer width="100%" height={256}>
            <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} width={40} />
              <Tooltip
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px' }}
                itemStyle={{ color: '#7c4dff' }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#7c4dff"
                strokeWidth={3}
                dot={{ fill: '#7c4dff', strokeWidth: 2 }}
                activeDot={{ r: 8, fill: '#c4b5fd' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
