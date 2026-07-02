import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'student' | 'teacher' | null;

export interface Submission {
  id: string;
  studentId: string;
  studentName: string;
  type: 'image' | 'video';
  url: string;
  status: 'analyzing' | 'graded' | 'needs_review';
  feedback?: string;
  score?: number;
  subject: string;
  timestamp: string;
}

interface AppState {
  role: UserRole;
  setRole: (role: UserRole) => void;
  submissions: Submission[];
  addSubmission: (submission: Omit<Submission, 'id' | 'timestamp'>) => void;
  updateSubmission: (id: string, updates: Partial<Submission>) => void;
}

const MOCK_INITIAL_SUBMISSIONS: Submission[] = [
  {
    id: 'sub_1',
    studentId: 'stu_1',
    studentName: 'Alex Johnson',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1633526543814-9710c77369c6?auto=format&fit=crop&q=80&w=800', // Mock math homework
    status: 'graded',
    feedback: 'Great work! You correctly applied the quadratic formula. Just watch out for the sign on step 3 next time.',
    score: 95,
    subject: 'Math',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
  },
  {
    id: 'sub_2',
    studentId: 'stu_2',
    studentName: 'Sarah Smith',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800', // Mock notes
    status: 'needs_review',
    feedback: 'AI could not confidently grade this essay on the French Revolution. Requires teacher review.',
    subject: 'History',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
  }
];

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>(null);
  const [submissions, setSubmissions] = useState<Submission[]>(MOCK_INITIAL_SUBMISSIONS);

  const addSubmission = (submission: Omit<Submission, 'id' | 'timestamp'>) => {
    const newSubmission: Submission = {
      ...submission,
      id: `sub_${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    setSubmissions((prev) => [newSubmission, ...prev]);
  };

  const updateSubmission = (id: string, updates: Partial<Submission>) => {
    setSubmissions((prev) =>
      prev.map((sub) => (sub.id === id ? { ...sub, ...updates } : sub))
    );
  };

  return (
    <AppContext.Provider value={{ role, setRole, submissions, addSubmission, updateSubmission }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
