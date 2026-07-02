import React from 'react';
import { Link } from 'react-router';
import { useAppContext, Submission } from '../context/AppContext';
import { Camera, ArrowRight, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const StudentDashboard: React.FC = () => {
  const { submissions } = useAppContext();
  const studentSubmissions = submissions.filter(s => s.studentId === 'stu_1' || s.studentId === 'stu_2'); // Normally filtered by logged in user

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Dashboard</h1>
          <p className="text-zinc-400">Track your recent submissions and feedback.</p>
        </div>
        <Link 
          to="/student/submit"
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-emerald-500/20"
        >
          <Camera size={20} />
          <span>New Submission</span>
        </Link>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white mb-4">Recent Activity</h2>
        {studentSubmissions.length === 0 ? (
          <div className="p-8 text-center bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-zinc-500">No submissions yet. Start by taking a photo of your work!</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {studentSubmissions.map((sub, index) => (
              <SubmissionCard key={sub.id} submission={sub} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const SubmissionCard: React.FC<{ submission: Submission; index: number }> = ({ submission, index }) => {
  const date = new Date(submission.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

  const getStatusConfig = (status: string) => {
    switch(status) {
      case 'graded':
        return { icon: <CheckCircle2 size={18} className="text-emerald-400" />, text: 'Graded', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', textColor: 'text-emerald-400' };
      case 'analyzing':
        return { icon: <Clock size={18} className="text-amber-400" />, text: 'Analyzing...', bg: 'bg-amber-500/10', border: 'border-amber-500/20', textColor: 'text-amber-400' };
      case 'needs_review':
        return { icon: <AlertCircle size={18} className="text-violet-400" />, text: 'Teacher Review', bg: 'bg-violet-500/10', border: 'border-violet-500/20', textColor: 'text-violet-400' };
      default:
        return { icon: <Clock size={18} />, text: 'Pending', bg: 'bg-zinc-800', border: 'border-zinc-700', textColor: 'text-zinc-400' };
    }
  };

  const statusConfig = getStatusConfig(submission.status);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="flex flex-col md:flex-row items-start md:items-center gap-4 p-4 bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 rounded-xl transition-colors cursor-pointer group"
    >
      <div className="w-24 h-24 rounded-lg bg-zinc-800 border border-zinc-700 overflow-hidden flex-shrink-0">
        {submission.url && <img src={submission.url} alt="Submission" className="w-full h-full object-cover" />}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <span className="font-semibold text-lg text-white truncate">{submission.subject} Homework</span>
          <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${statusConfig.bg} ${statusConfig.border} ${statusConfig.textColor}`}>
            {statusConfig.icon}
            {statusConfig.text}
          </span>
        </div>
        <p className="text-sm text-zinc-500 mb-2">{date}</p>
        
        {submission.feedback && (
          <p className="text-sm text-zinc-300 line-clamp-2">{submission.feedback}</p>
        )}
      </div>

      {submission.score !== undefined && (
        <div className="flex flex-col items-center justify-center p-3 bg-zinc-950 rounded-lg border border-zinc-800 min-w-[80px]">
          <span className="text-2xl font-bold text-white">{submission.score}</span>
          <span className="text-xs text-zinc-500">Score</span>
        </div>
      )}

      <div className="hidden md:flex w-10 h-10 rounded-full bg-zinc-800 group-hover:bg-zinc-700 items-center justify-center text-zinc-400 group-hover:text-white transition-colors">
        <ArrowRight size={20} />
      </div>
    </motion.div>
  );
};
