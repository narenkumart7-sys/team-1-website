import { useState } from "react";
import { Camera, X, CheckCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";

export function Submit() {
  const navigate = useNavigate();
  const [state, setState] = useState<"idle" | "scanning" | "analyzing" | "result">("idle");

  const handleCapture = () => {
    setState("scanning");
    setTimeout(() => {
      setState("analyzing");
      setTimeout(() => {
        setState("result");
      }, 2000);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-black relative">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-4 z-20 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
        <button
          onClick={() => navigate("/")}
          className="w-10 h-10 bg-zinc-800/50 rounded-full flex items-center justify-center text-white backdrop-blur-md"
        >
          <X size={20} />
        </button>
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-800/50 backdrop-blur-md">
          <Camera size={14} className="text-violet-400" />
          <span className="text-sm font-semibold text-white">Drop In</span>
        </div>
        <div className="w-10" />
      </div>

      {/* Camera Viewfinder (Simulated) */}
      <div className="flex-1 relative overflow-hidden bg-zinc-900">
        <img
          src="https://images.unsplash.com/photo-1676302447092-14a103558511?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kd3JpdHRlbiUyMG1hdGglMjBub3RlYm9va3xlbnwxfHx8fDE3ODIzMTc3MDN8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Notebook with handwritten work"
          className="w-full h-full object-cover opacity-80"
        />

        {/* Frame Guides */}
        <div className="absolute inset-8 border-2 border-white/20 rounded-xl pointer-events-none">
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-violet-500 rounded-tl-lg" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-violet-500 rounded-tr-lg" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-violet-500 rounded-bl-lg" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-violet-500 rounded-br-lg" />
        </div>

        {/* Hint text */}
        {state === "idle" && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md text-xs text-zinc-300 whitespace-nowrap">
            Align your work within the frame and tap to drop in
          </div>
        )}

        {/* Scanning Animation */}
        <AnimatePresence>
          {state === "scanning" && (
            <motion.div
              initial={{ top: "0%" }}
              animate={{ top: "100%" }}
              transition={{ duration: 1.5, ease: "linear" }}
              className="absolute left-0 right-0 h-1 bg-violet-500 shadow-[0_0_15px_rgba(124,77,255,0.8)] z-10"
            />
          )}
        </AnimatePresence>

        {/* Analyzing Overlay */}
        <AnimatePresence>
          {state === "analyzing" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center gap-4 text-white"
            >
              <Loader2 className="animate-spin text-violet-500" size={48} />
              <p className="text-lg font-medium animate-pulse">Argus AI is analysing your work...</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result Overlay */}
        <AnimatePresence>
          {state === "result" && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute inset-0 bg-zinc-950/90 backdrop-blur-md z-30 flex flex-col items-center justify-center p-6"
            >
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6 border border-green-500/30">
                <CheckCircle className="text-green-400" size={40} />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Analysis Complete!</h2>

              <div className="w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-2xl p-5 mb-8 space-y-4">
                <div className="space-y-1">
                  <p className="text-sm text-zinc-400">Argus Feedback</p>
                  <p className="text-zinc-100 text-sm leading-relaxed">
                    Great attempt, Aarav! You applied the quadratic formula correctly, but missed a negative sign in step 2. Review the discriminant section in LessonLoop.
                  </p>
                </div>
                <div className="h-px w-full bg-zinc-800" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Sent to Ms. Preethi Nair</span>
                  <span className="text-violet-400 font-medium">Synced ✓</span>
                </div>
              </div>

              <div className="flex gap-4 w-full max-w-sm">
                <button
                  onClick={() => setState("idle")}
                  className="flex-1 py-3 px-4 rounded-xl bg-zinc-800 font-medium text-white hover:bg-zinc-700 transition-colors"
                >
                  Drop Another
                </button>
                <button
                  onClick={() => navigate("/")}
                  className="flex-1 py-3 px-4 rounded-xl bg-violet-600 font-medium text-white hover:bg-violet-500 transition-colors"
                >
                  Done
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Controls */}
      <div className="h-32 bg-black flex items-center justify-center pb-safe">
        <button
          onClick={handleCapture}
          disabled={state !== "idle"}
          className="w-20 h-20 rounded-full border-4 border-zinc-400 flex items-center justify-center p-1 transition-transform active:scale-95 disabled:opacity-50"
        >
          <div className="w-full h-full bg-white rounded-full" />
        </button>
      </div>
    </div>
  );
}
