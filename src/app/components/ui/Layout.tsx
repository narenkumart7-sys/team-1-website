import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router';
import { useAppContext } from '../context/AppContext';
import { BookOpen, LogOut, Home, BarChart3, Camera, Bell } from 'lucide-react';
import { motion } from 'motion/react';

export const Layout: React.FC = () => {
  const { role, setRole } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    setRole(null);
    navigate('/');
  };

  if (!role && location.pathname !== '/') {
    // Redirect to home if no role selected
    React.useEffect(() => {
      navigate('/');
    }, [navigate]);
    return null;
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500/30">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
              <BookOpen size={18} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">Noxus</span>
          </Link>

          {role && (
            <div className="flex items-center gap-6">
              <nav className="hidden md:flex items-center gap-1">
                {role === 'student' && (
                  <>
                    <NavLink to="/student" icon={<Home size={18} />} label="Dashboard" />
                    <NavLink to="/student/submit" icon={<Camera size={18} />} label="Snap & Submit" highlight />
                  </>
                )}
                {role === 'teacher' && (
                  <>
                    <NavLink to="/teacher" icon={<BarChart3 size={18} />} label="Overview" />
                  </>
                )}
              </nav>

              <div className="flex items-center gap-3 border-l border-zinc-800 pl-6">
                <button className="w-9 h-9 rounded-full hover:bg-zinc-800 flex items-center justify-center text-zinc-400 transition-colors relative">
                  <Bell size={18} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-zinc-950"></span>
                </button>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 overflow-hidden">
                    <img 
                      src={role === 'student' ? "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150" : "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"} 
                      alt="Avatar" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="text-sm text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
};

const NavLink: React.FC<{ to: string; icon: React.ReactNode; label: string; highlight?: boolean }> = ({ to, icon, label, highlight }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
        isActive 
          ? highlight 
            ? 'bg-emerald-500/10 text-emerald-400' 
            : 'bg-zinc-800 text-white'
          : highlight
            ? 'text-emerald-500 hover:bg-emerald-500/10'
            : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
      }`}
    >
      {icon}
      {label}
      {isActive && (
        <motion.div
          layoutId="navbar-indicator"
          className={`absolute bottom-[-16px] left-0 right-0 h-[2px] ${highlight ? 'bg-emerald-500' : 'bg-zinc-400'}`}
          initial={false}
        />
      )}
    </Link>
  );
};
