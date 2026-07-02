import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAppContext } from '../../context/AppContext';
import { UploadCloud, Camera, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const StudentSubmit: React.FC = () => {
  const { addSubmission } = useAppContext();
  const navigate = useNavigate();
  
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'done'>('idle');
  const [feedback, setFeedback] = useState<{ score: number, text: string } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = () => {
    if (!preview) return;
    setStatus('analyzing');

    // Simulate AI processing
    setTimeout(() => {
      setStatus('done');
      setFeedback({
        score: 88,
        text: "Good attempt! The logic is mostly correct, but you missed a negative sign in the second equation. I've highlighted the exact step for you to review."
      });
      
      // Add to store
      addSubmission({
        studentId: 'stu_1',
        studentName: 'Alex Johnson',
        type: 'image',
        url: preview,
        status: 'graded',
        feedback: "Good attempt! The logic is mostly correct, but you missed a negative sign in the second equation. I've highlighted the exact step for you to review.",
        score: 88,
        subject: 'Math'
      });
    }, 3000);
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-white mb-3">Snap & Submit</h1>
        <p className="text-zinc-400">Take a photo of your work to get instant AI feedback.</p>
      </div>

      <AnimatePresence mode="wait">
        {status === 'idle' && (
          <motion.div 
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-zinc-900 border-2 border-dashed border-zinc-700 hover:border-emerald-500/50 rounded-3xl p-1 relative overflow-hidden transition-colors"
          >
            {preview ? (
              <div className="relative rounded-2xl overflow-hidden bg-zinc-950 aspect-video">
                <img src={preview} alt="Preview" className="w-full h-full object-contain" />
                <button 
                  onClick={() => { setFile(null); setPreview(null); }}
                  className="absolute top-4 right-4 bg-zinc-900/80 backdrop-blur text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-zinc-800"
                >
                  Change Photo
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center py-32 px-4 cursor-pointer rounded-2xl bg-zinc-900/50 hover:bg-zinc-800/50 transition-colors">
                <div className="w-20 h-20 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 mb-6 group-hover:scale-110 transition-transform">
                  <Camera size={32} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Tap to take a photo</h3>
                <p className="text-zinc-500 text-sm">or drag and drop your image here</p>
                <input type="file" className="hidden" accept="image/*,video/*" onChange={handleFileChange} />
              </label>
            )}
          </motion.div>
        )}

        {status === 'analyzing' && (
          <motion.div 
            key="analyzing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center py-32 px-4 bg-zinc-900 border border-zinc-800 rounded-3xl"
          >
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full animate-pulse" />
              <div className="w-24 h-24 bg-zinc-950 border-2 border-emerald-500/50 rounded-full flex items-center justify-center relative z-10">
                <Sparkles className="text-emerald-400 animate-pulse" size={32} />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">AI is analyzing your work...</h3>
            <p className="text-zinc-400">Checking steps, verifying logic, and preparing feedback.</p>
          </motion.div>
        )}

        {status === 'done' && feedback && (
          <motion.div 
            key="done"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-8 text-center">
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-400">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">Grading Complete!</h2>
              <div className="text-5xl font-black text-emerald-400 mb-6">{feedback.score}<span className="text-2xl text-emerald-500/50">/100</span></div>
              <p className="text-lg text-emerald-100/80 max-w-lg mx-auto">{feedback.text}</p>
            </div>
            
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => navigate('/student')}
                className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl font-medium transition-colors"
              >
                Back to Dashboard
              </button>
              <button 
                onClick={() => {
                  setFile(null);
                  setPreview(null);
                  setStatus('idle');
                  setFeedback(null);
                }}
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-medium transition-colors shadow-lg shadow-emerald-500/20"
              >
                Submit Another
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {status === 'idle' && preview && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 flex justify-end"
        >
          <button 
            onClick={handleSubmit}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40"
          >
            <Sparkles size={20} />
            Analyze & Submit
          </button>
        </motion.div>
      )}
    </div>
  );
};
