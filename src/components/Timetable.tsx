import React, { useState, useEffect } from 'react';
import { RefreshCw, GraduationCap, Sparkles, BrainCircuit, Calendar, Clock, BookOpen, AlertCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { StudyPlan } from '../services/timetableService';
import { Link } from 'react-router-dom';

export default function Timetable() {
  const [plan, setPlan] = useState<StudyPlan | null>(() => {
    const saved = localStorage.getItem('curator_study_plan');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeDay, setActiveDay] = useState<string>('');

  useEffect(() => {
    if (plan && plan.timetable.length > 0) {
      setActiveDay(plan.timetable[0].day);
    }
  }, [plan]);

  const uniqueDays = Array.from(new Set(plan?.timetable.map(t => t.day) || []));

  if (!plan) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Calendar className="mx-auto text-on-surface-variant/30 mb-6" size={64} />
          <h1 className="text-3xl font-extrabold font-headline mb-4">No Timetable Yet</h1>
          <p className="text-on-surface-variant mb-8 max-w-md mx-auto">
            Add your subjects in the Curriculum section and generate a smart study path to see your timetable here.
          </p>
          <Link to="/add-subjects" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-on-primary rounded-full font-bold shadow-xl">
            Go to Curriculum
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col gap-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="font-headline text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight mb-2">Smart Timetable</h1>
          <p className="font-body text-on-surface-variant text-lg">Curated path for your upcoming finals.</p>
        </motion.div>
        <Link 
          to="/add-subjects"
          className="flex items-center gap-2 px-6 py-3 bg-primary text-on-primary rounded-full font-headline font-bold shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
        >
          <RefreshCw size={18} />
          Adjust Curriculum
        </Link>
      </div>

      {/* Prioritization Summary */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold font-headline flex items-center gap-3">
          <Sparkles className="text-secondary" />
          Prioritization & Strategy
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plan.prioritizedSubjects.map((subject, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className={`p-6 rounded-3xl border ${subject.importance === 'Critical' ? 'bg-red-50/50 border-red-200' : 'bg-surface-container-low border-outline-variant/10'}`}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-headline font-extrabold text-on-surface">{subject.subjectName}</h3>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  subject.importance === 'Critical' ? 'bg-red-500 text-white' : 
                  subject.importance === 'High' ? 'bg-primary text-white' : 'bg-secondary text-white'
                }`}>
                  {subject.importance}
                </span>
              </div>
              <div className="space-y-3">
                <div className="flex gap-2">
                  <Info className="text-on-surface-variant shrink-0" size={16} />
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    <span className="font-bold uppercase tracking-wider text-[9px]">How to study:</span><br/>
                    {subject.strategy}
                  </p>
                </div>
                <p className="text-xs font-semibold italic text-on-surface-variant/80">
                  {subject.summary}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Calendar Strip */}
      <section className="no-scrollbar overflow-x-auto -mx-6 px-6">
        <div className="flex gap-4 pb-4">
          {uniqueDays.map((day, i) => (
            <button 
              key={i}
              onClick={() => setActiveDay(day)}
              className={`flex-shrink-0 w-24 h-24 flex flex-col items-center justify-center rounded-3xl transition-all ${
                activeDay === day ? 'bg-primary text-on-primary shadow-xl scale-105' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <span className="font-label text-[10px] font-black mb-1 uppercase tracking-widest leading-none">
                {day.split(' ')[0]}
              </span>
              <span className="font-headline text-xl font-black">{day.split(' ')[1] || day}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Schedule Content */}
      <section className="space-y-8 relative pb-20">
        <div className="absolute left-10 md:left-14 top-4 bottom-4 w-[2px] bg-surface-container-highest"></div>
        
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeDay}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {plan.timetable.filter(s => s.day === activeDay).map((slot, i) => (
              <div key={i} className="flex gap-8 md:gap-12 relative items-start">
                <div className="w-20 text-right pt-4 shrink-0 font-label font-black text-[10px] text-on-surface-variant uppercase tracking-widest flex flex-col items-end">
                  <Clock size={14} className="mb-1" />
                  {slot.time}
                </div>
                <div className="flex-grow bg-surface-container-lowest rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all border-l-[12px] border-primary flex flex-col md:flex-row md:items-center justify-between gap-8 group">
                  <div className="space-y-2">
                    <span className="font-label text-[10px] font-black uppercase tracking-[0.2em] text-primary">{slot.category}</span>
                    <h3 className="font-headline text-2xl font-bold text-on-surface leading-tight">{slot.subjectName}</h3>
                    <div className="flex items-center gap-2 text-on-surface-variant font-medium">
                      <BookOpen size={16} />
                      <span className="text-sm">{slot.topic}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 shrink-0">
                    <div className="flex items-center gap-2 px-4 py-2 bg-surface-container-high rounded-xl text-[10px] font-black text-on-surface-variant uppercase tracking-widest">
                      <Clock size={12} />
                      {slot.duration}
                    </div>
                    <button 
                      onClick={() => alert(`Strategy: ${slot.strategy}`)}
                      className="flex items-center gap-3 px-6 py-3 bg-primary text-on-primary rounded-full font-label text-[10px] font-black uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-md active:scale-95"
                    >
                      AI Strategy
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
