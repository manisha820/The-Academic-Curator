import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Calendar, Brain, ArrowRight, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { generateStudyPlan, Subject, StudyPlan } from '../services/timetableService';
import { useNavigate } from 'react-router-dom';

export default function SubjectManager() {
  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem('curator_subjects');
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem('curator_subjects', JSON.stringify(subjects));
  }, [subjects]);

  const addSubject = () => {
    const newSubject: Subject = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      examDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      difficulty: 'medium',
      status: 'new'
    };
    setSubjects([...subjects, newSubject]);
  };

  const removeSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const updateSubject = (id: string, updates: Partial<Subject>) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const handleGenerate = async () => {
    if (subjects.length === 0) {
      setError("Please add at least one subject.");
      return;
    }
    if (subjects.some(s => !s.name.trim())) {
      setError("Please ensure all subjects have names.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const plan = await generateStudyPlan(subjects);
      localStorage.setItem('curator_study_plan', JSON.stringify(plan));
      navigate('/timetable');
    } catch (err) {
      console.error(err);
      setError("Failed to generate plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-4xl md:text-5xl font-extrabold font-headline text-on-background tracking-tight mb-3">
            Your Curriculum
          </h1>
          <p className="text-on-surface-variant text-lg max-w-lg">
            Add your subjects and exam dates. Our AI Professor will architect a perfect study path tailored to your exam timeline.
          </p>
        </motion.div>
        
        <button 
          onClick={addSubject}
          className="flex items-center gap-2 px-6 py-3 bg-surface-container-high text-primary rounded-full font-headline font-bold hover:bg-primary hover:text-white transition-all active:scale-95 shadow-sm"
        >
          <Plus size={20} />
          Add Subject
        </button>
      </div>

      <AnimatePresence mode="popLayout">
        <div className="grid grid-cols-1 gap-6 mb-12">
          {subjects.map((subject, index) => (
            <motion.div 
              key={subject.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-surface-container-lowest p-6 md:p-8 rounded-[2rem] shadow-sm border border-outline-variant/5 flex flex-col md:flex-row gap-6 items-start md:items-center relative group"
            >
              <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant font-black text-sm shrink-0">
                {index + 1}
              </div>

              <div className="flex-grow grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-1">Subject Name</label>
                  <input 
                    type="text" 
                    value={subject.name}
                    onChange={(e) => updateSubject(subject.id, { name: e.target.value })}
                    placeholder="e.g., Quantum Mechanics"
                    className="w-full bg-surface-container-low border-2 border-transparent focus:border-primary/20 rounded-2xl px-5 py-3 font-semibold outline-none transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-1">Exam Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
                    <input 
                      type="date" 
                      value={subject.examDate}
                      onChange={(e) => updateSubject(subject.id, { examDate: e.target.value })}
                      className="w-full bg-surface-container-low border-2 border-transparent focus:border-primary/20 rounded-2xl pl-12 pr-4 py-3 font-semibold outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-1">Difficulty</label>
                  <select 
                    value={subject.difficulty}
                    onChange={(e) => updateSubject(subject.id, { difficulty: e.target.value as any })}
                    className="w-full bg-surface-container-low border-2 border-transparent focus:border-primary/20 rounded-2xl px-5 py-3 font-semibold outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="low">Easy Peasy</option>
                    <option value="medium">Challenging</option>
                    <option value="high">Hard Core</option>
                  </select>
                </div>
              </div>

              <button 
                onClick={() => removeSubject(subject.id)}
                className="p-3 text-red-400 hover:bg-red-50 rounded-2xl transition-all md:opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={20} />
              </button>
            </motion.div>
          ))}
        </div>
      </AnimatePresence>

      {subjects.length === 0 && (
        <div className="text-center py-20 bg-surface-container-low rounded-[3rem] border-2 border-dashed border-outline-variant/20 mb-12">
          <Book className="mx-auto text-on-surface-variant/30 mb-4" size={48} />
          <p className="text-on-surface-variant font-bold">No subjects added yet. Start by adding your curriculum.</p>
        </div>
      )}

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-center gap-3 mb-8 border border-red-100"
        >
          <AlertCircle size={20} />
          <span className="font-bold text-sm">{error}</span>
        </motion.div>
      )}

      <div className="flex flex-col items-center gap-4">
        <button 
          onClick={handleGenerate}
          disabled={loading || subjects.length === 0}
          className="w-full max-w-sm group relative flex items-center justify-center gap-3 px-8 py-5 bg-on-surface text-surface rounded-full font-headline font-black text-lg overflow-hidden transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:pointer-events-none shadow-2xl"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={24} />
              Architecting...
            </>
          ) : (
            <>
              <Sparkles size={24} className="text-secondary-container" />
              Generate Study Path
              <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={24} />
            </>
          )}
          
          {loading && (
            <motion.div 
              className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-primary via-secondary to-tertiary"
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            />
          )}
        </button>
        <p className="text-xs font-bold text-on-surface-variant/40 uppercase tracking-[0.2em]">Crafted by Gemini 3.1 Pro</p>
      </div>
    </div>
  );
}

function Book({ className, size }: { className?: string, size?: number }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}
