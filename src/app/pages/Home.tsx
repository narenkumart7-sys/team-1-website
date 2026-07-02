import React from 'react';
import { useNavigate } from 'react-router';
import { useAppContext } from '../context/AppContext';
import { User, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  const { setRole } = useAppContext();
  const navigate = useNavigate();

  const handleSelectRole = (role: 'student' | 'teacher') => {
    setRole(role);
    navigate(`/${role}`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="inline-block px-3 py-1 mb-6 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium tracking-wide">
          Zero-Friction Grading & Feedback
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-500 mb-6 tracking-tight">
          Welcome to Noxus
        </h1>
        <p className="text-lg text-zinc-400 mb-12 max-w-xl mx-auto leading-relaxed">
          Snap a photo of your work, get instant AI-powered feedback, and seamlessly sync your progress with your teachers.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-lg mx-auto">
          <button
            onClick={() => handleSelectRole('student')}
            className="group relative flex flex-col items-center justify-center p-8 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-emerald-500/50 hover:bg-zinc-800/50 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-all duration-300">
              <User size={32} />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">I'm a Student</h2>
            <p className="text-sm text-zinc-500 text-center">Snap & learn instantly</p>
          </button>

          <button
            onClick={() => handleSelectRole('teacher')}
            className="group relative flex flex-col items-center justify-center p-8 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-violet-500/50 hover:bg-zinc-800/50 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-violet-500/20 group-hover:text-violet-400 transition-all duration-300">
              <GraduationCap size={32} />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">I'm a Teacher</h2>
            <p className="text-sm text-zinc-500 text-center">Track progress effortlessly</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
