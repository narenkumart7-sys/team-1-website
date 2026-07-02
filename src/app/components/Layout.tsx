import { Outlet, NavLink } from "react-router";
import { Home, Camera, BookOpen, TrendingUp, User, CalendarCheck, MessageCircleHeart, ClipboardList, ShoppingBag } from "lucide-react";
import { clsx } from "clsx";
import { GlobalChatbot } from "./GlobalChatbot";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import argusLogo from "@/imports/image-1.png";

export function Layout() {
  const navItems = [
    { to: "/", icon: Home, label: "Home" },
    { to: "/submit", icon: Camera, label: "Drop In" },
    { to: "/lessons", icon: BookOpen, label: "LessonLoop" },
    { to: "/growth", icon: TrendingUp, label: "Progress Path" },
    { to: "/attendance", icon: CalendarCheck, label: "Attendance" },
    { to: "/connect", icon: MessageCircleHeart, label: "Connect" },
    { to: "/report", icon: ClipboardList, label: "Report Card" },
    { to: "/store", icon: ShoppingBag, label: "ScholarCart" },
    { to: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-50 selection:bg-purple-500/30" style={{ fontFamily: "'Manrope', sans-serif" }}>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-zinc-800 bg-zinc-950/50 backdrop-blur-xl">
        <div className="p-5 pb-4 flex items-center gap-3">
          <ImageWithFallback
            src={argusLogo}
            alt="Argus logo"
            className="w-10 h-10 rounded-xl object-contain shrink-0"
          />
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent leading-tight">
              Argus
            </h1>
            <p className="text-[9px] text-zinc-600 font-semibold tracking-widest uppercase">Learning</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                clsx(
                  "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 text-sm",
                  isActive
                    ? "bg-violet-500/10 text-violet-400 font-semibold"
                    : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100"
                )
              }
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <NavLink to="/profile" className="flex items-center gap-3 px-2 rounded-xl hover:bg-zinc-800/50 py-2 transition-colors group">
            <div className="w-9 h-9 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-xs font-bold text-violet-400 shrink-0">
              AM
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-200 group-hover:text-white transition-colors">Aarav Mehta</p>
              <p className="text-[10px] text-zinc-500">Grade 10 · Science</p>
            </div>
          </NavLink>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-y-auto pb-20 md:pb-0">
        <Outlet />
      </main>

      {/* Global Chatbot Widget */}
      <GlobalChatbot />

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t border-zinc-800 bg-zinc-950/90 backdrop-blur-xl pb-safe z-40">
        <div className="flex justify-around items-center p-1 overflow-x-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                clsx(
                  "flex flex-col items-center gap-0.5 px-1.5 py-2 rounded-xl min-w-[50px]",
                  isActive ? "text-violet-400" : "text-zinc-600 hover:text-zinc-300"
                )
              }
            >
              <item.icon size={20} />
              <span className="text-[8px] font-semibold leading-none">{item.label.split(" ")[0]}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
