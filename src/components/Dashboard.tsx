import React from 'react';
import { TrendingUp, BookOpen, FlaskConical, History, Terminal, Database, Shield, BrainCircuit, PlayCircle, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-12">
      {/* Welcoming Header */}
      <section>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold font-headline text-on-background tracking-tight mb-2">
              Good Morning, Alex
            </h1>
            <p className="text-on-surface-variant text-lg">
              You've completed <span className="font-bold text-primary">65%</span> of your study goals for today. Keep the momentum!
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm flex items-center gap-4 min-w-[280px]"
          >
            <div className="p-3 bg-secondary-container rounded-2xl text-on-secondary-container">
              <TrendingUp size={24} />
            </div>
            <div>
              <div className="text-on-surface-variant text-sm font-label font-semibold">Daily Average</div>
              <div className="text-2xl font-bold font-headline">4h 32m</div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Area */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Ask AI Professor Bar */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-tertiary">
              <BrainCircuit size={24} />
            </div>
            <input 
              type="text" 
              placeholder="Ask the AI Professor about 'Quantum Mechanics' or 'Exam Strategies'..."
              className="w-full pl-16 pr-32 py-5 bg-surface-container-highest/50 border-2 border-transparent focus:border-tertiary/20 rounded-full outline-none transition-all placeholder:text-on-surface-variant/60 font-medium text-lg shadow-sm"
            />
            <div className="absolute inset-y-2 right-2">
              <button className="h-full px-8 bg-gradient-to-r from-tertiary to-tertiary-dim text-white rounded-full font-bold font-headline flex items-center gap-2 hover:shadow-lg transition-all active:scale-95">
                Inquire
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Upcoming Exam Card */}
            <motion.div 
              whileHover={{ y: -4 }}
              className="bg-gradient-to-br from-primary to-primary-dim p-8 rounded-[2.5rem] text-on-primary shadow-xl flex flex-col justify-between min-h-[320px] relative overflow-hidden"
            >
              <div className="absolute -right-8 -top-8 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
              <div>
                <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold font-label uppercase tracking-widest">
                  Urgent Focus
                </span>
                <h3 className="text-3xl font-extrabold font-headline mt-4 mb-2 leading-tight">
                  Advanced Algorithms Final
                </h3>
                <p className="text-on-primary/80">Room 402 • Main Engineering Wing</p>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-4xl font-black font-headline">02d : 14h</div>
                  <div className="text-on-primary/60 text-[10px] font-bold font-label uppercase tracking-widest mt-1">Remaining Time</div>
                </div>
                <button className="bg-white text-primary px-6 py-3 rounded-full font-bold shadow-lg hover:bg-surface-container-lowest transition-colors">
                  Study Guide
                </button>
              </div>
            </motion.div>

            {/* Timetable Section */}
            <div className="bg-surface-container-low p-8 rounded-[2.5rem]">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold font-headline">Smart Timetable</h3>
                <Link to="/timetable" className="text-primary font-bold text-sm hover:underline">View All</Link>
              </div>
              <div className="space-y-4">
                {[
                  { title: 'Data Structures', topic: 'B-Trees & Red-Black Trees', time: '14:00', duration: '60 mins', color: 'primary', icon: BookOpen },
                  { title: 'Discrete Math', topic: 'Graph Theory Basics', time: '16:30', duration: '45 mins', color: 'secondary', icon: FlaskConical },
                  { title: 'Ethics in AI', topic: 'Bias in Algorithmic Models', time: '18:00', duration: '90 mins', color: 'tertiary', icon: History }
                ].map((item, id) => (
                  <div key={id} className="bg-surface-container-lowest p-4 rounded-2xl flex items-center gap-4 hover:scale-[1.02] transition-transform cursor-pointer group">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-${item.color} bg-surface-container-low`}>
                      <item.icon size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-on-surface">{item.title}</div>
                      <div className="text-[10px] text-on-surface-variant font-label font-bold uppercase">{item.topic}</div>
                    </div>
                    <div className="text-right">
                      <div className={`font-black text-${item.color}`}>{item.time}</div>
                      <div className="text-[10px] uppercase font-bold text-on-surface-variant/60">{item.duration}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Featured Subjects */}
          <section>
             <h3 className="text-2xl font-extrabold font-headline mb-6 flex items-center gap-2">
                Featured Subjects
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {[
                 { title: 'OS Design', desc: '4 Units • Midterm Prep', progress: 82, icon: Terminal, color: 'primary' },
                 { title: 'DB Systems', desc: '3 Units • SQL Optimization', progress: 45, icon: Database, color: 'secondary' },
                 { title: 'Cybersecurity', desc: '4 Units • Network Defense', progress: 20, icon: Shield, color: 'tertiary' }
               ].map((subject, id) => (
                 <div key={id} className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                   <div className="flex items-center gap-4 mb-6">
                     <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-${subject.color} bg-surface-container-low`}>
                       <subject.icon size={28} />
                     </div>
                     <div>
                       <h4 className="font-bold font-headline">{subject.title}</h4>
                       <p className="text-[10px] font-bold uppercase text-on-surface-variant tracking-wider">{subject.desc}</p>
                     </div>
                   </div>
                   <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-bold font-label uppercase">
                        <span>Progress</span>
                        <span className={`text-${subject.color}`}>{subject.progress}%</span>
                      </div>
                      <div className="w-full bg-surface-container-low h-2.5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${subject.progress}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={`bg-${subject.color} h-full rounded-full`}
                        />
                      </div>
                   </div>
                 </div>
               ))}
             </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          {/* AI Professor Insights */}
          <div className="bg-white/60 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/50 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-tertiary rounded-lg text-white">
                <BrainCircuit size={24} />
              </div>
              <h3 className="text-xl font-bold font-headline">Professor Insight</h3>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-2xl relative border-l-4 border-tertiary">
              <p className="text-on-surface leading-relaxed italic text-sm">
                "Alex, I noticed you struggle with 'Recursion' late at night. Try reviewing these concepts during your 14:00 session today for better retention."
              </p>
            </div>
            <div className="mt-6">
              <h4 className="text-[10px] font-bold font-label text-on-surface-variant uppercase tracking-widest mb-3">
                Recommended Resources
              </h4>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-3 bg-tertiary/5 rounded-xl cursor-pointer hover:bg-tertiary/10 transition-colors">
                  <PlayCircle size={18} className="text-tertiary" />
                  <span className="text-xs font-semibold">Visualizing Recursion (12m)</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-tertiary/5 rounded-xl cursor-pointer hover:bg-tertiary/10 transition-colors">
                  <FileText size={18} className="text-tertiary" />
                  <span className="text-xs font-semibold">Master Theorem Cheatsheet</span>
                </div>
              </div>
            </div>
          </div>

          {/* Study Streak Card */}
          <div className="bg-surface-container-high p-8 rounded-[2.5rem] text-center">
            <div className="relative w-32 h-32 mx-auto mb-6">
               <svg className="w-full h-full transform -rotate-90">
                 <circle 
                  className="text-surface-container" 
                  cx="64" cy="64" r="58" 
                  fill="transparent" 
                  stroke="currentColor" 
                  strokeWidth="10" 
                 />
                 <motion.circle 
                  initial={{ strokeDashoffset: 364 }}
                  animate={{ strokeDashoffset: 109 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="text-secondary" 
                  cx="64" cy="64" r="58" 
                  fill="transparent" 
                  stroke="currentColor" 
                  strokeWidth="10" 
                  strokeDasharray="364.4"
                  strokeLinecap="round"
                 />
               </svg>
               <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="text-3xl font-black font-headline tracking-tighter">12</span>
                 <span className="text-[10px] font-bold uppercase tracking-widest">Days</span>
               </div>
            </div>
            <h3 className="text-lg font-extrabold font-headline mb-2 text-on-surface">Unstoppable Streak!</h3>
            <p className="text-on-surface-variant text-xs mb-6 px-4">You're in the top 5% of students this week. Keep showing up!</p>
            <button className="w-full bg-on-surface text-surface py-4 rounded-full font-bold font-headline hover:bg-on-surface/90 transition-colors shadow-lg">
              View Achievements
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
