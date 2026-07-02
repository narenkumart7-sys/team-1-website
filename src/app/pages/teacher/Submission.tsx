import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { useAppContext } from '../../context/AppContext';
import { ArrowLeft, Check, Edit3, MessageSquare, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const TeacherSubmission: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { submissions, updateSubmission } = useAppContext();
  
  const submission = submissions.find(s => s.id === id);
  const [isEditing, setIsEditing] = useState(false);
  const [editScore, setEditScore] = useState(submission?.score?.toString() || '');
  const [editFeedback, setEditFeedback] = useState(submission?.feedback || '');

  if (!submission) {
    return <div className="text-white text-center py-20">Submission not found</div>;
  }

  const handleSave = () => {
    updateSubmission(submission.id, {
      score: parseInt(editScore) || undefined,
      feedback: editFeedback,
      status: 'graded'
    });
    setIsEditing(false);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <Link to="/teacher" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-6">
        <ArrowLeft size={16} />
        <span>Back to Dashboard</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Viewer */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col">
          <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-950/50">
            <h2 className="font-semibold text-white">Student Submission</h2>
            <span className="text-xs text-zinc-500">{new Date(submission.timestamp).toLocaleString()}</span>
          </div>
          <div className="flex-1 bg-zinc-950 p-4 relative min-h-[500px]">
            {submission.url ? (
              <img src={submission.url} alt="Submission content" className="w-full h-full object-contain rounded-lg" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-zinc-600">No media attached</div>
            )}
            
            {/* Mock AI Bounding Box / Overlay to simulate "analysis" */}
            {submission.status === 'needs_review' && (
              <div className="absolute top-1/4 left-1/4 w-32 h-24 border-2 border-dashed border-violet-500 bg-violet-500/10 rounded">
                <div className="absolute -top-6 left-0 bg-violet-500 text-white text-[10px] px-2 py-0.5 rounded font-bold">Uncertain Region</div>
              </div>
            )}
          </div>
        </div>

        {/* Feedback Panel */}
        <div className="flex flex-col gap-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-zinc-800">
              <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-lg font-bold text-zinc-400">
                {submission.studentName.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">{submission.studentName}</h1>
                <p className="text-sm text-zinc-400">{submission.subject} Homework</p>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <MessageSquare size={18} className="text-emerald-400" />
                AI Grading Result
              </h2>
              {!isEditing && (
                <button onClick={() => setIsEditing(true)} className="text-sm flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors">
                  <Edit3 size={14} />
                  Override
                </button>
              )}
            </div>

            {submission.status === 'needs_review' && !isEditing && (
              <div className="mb-6 p-4 bg-violet-500/10 border border-violet-500/20 rounded-xl flex items-start gap-3">
                <AlertCircle className="text-violet-400 mt-0.5 shrink-0" size={18} />
                <div>
                  <h3 className="text-violet-400 font-medium text-sm mb-1">Manual Review Requested</h3>
                  <p className="text-sm text-violet-300/80">The AI confidence was too low to auto-grade this submission. Please review and provide a score.</p>
                </div>
              </div>
            )}

            {isEditing ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-1.5">Score (0-100)</label>
                  <input 
                    type="number" 
                    value={editScore}
                    onChange={(e) => setEditScore(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500"
                    placeholder="Enter score"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-1.5">Feedback</label>
                  <textarea 
                    value={editFeedback}
                    onChange={(e) => setEditFeedback(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-lg px-4 py-2.5 min-h-[150px] focus:outline-none focus:border-emerald-500"
                    placeholder="Provide constructive feedback..."
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button onClick={() => setIsEditing(false)} className="px-4 py-2 rounded-lg text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
                    Cancel
                  </button>
                  <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-emerald-500/20">
                    <Check size={16} />
                    Save & Publish
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-center py-8">
                  <div className="text-center">
                    <div className="text-6xl font-black text-white mb-2">
                      {submission.score !== undefined ? submission.score : '-'}
                    </div>
                    <div className="text-sm text-zinc-500 uppercase tracking-widest font-semibold">Score</div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-2">Feedback</h3>
                  <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                    <p className="text-zinc-300 leading-relaxed whitespace-pre-wrap">
                      {submission.feedback || "No feedback provided yet."}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
