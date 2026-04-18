import React from 'react';
import { BrainCircuit, CheckCircle2, Lightbulb, Send, Paperclip, Book, Mic } from 'lucide-react';
import { motion } from 'motion/react';

export default function AIProfessor() {
  return (
    <div className="max-w-5xl mx-auto w-full px-4 md:px-8 flex flex-col min-h-[calc(100vh-80px)]">
      {/* Header */}
      <section className="mt-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-headline font-extrabold text-on-surface tracking-tight">
            AI Professor - Mathematics
          </h1>
          <div className="flex items-center gap-2 mt-2">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            <span className="text-on-surface-variant font-label text-sm font-semibold uppercase tracking-wider">
              Active Session: Advanced Calculus
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="bg-surface-container-low px-4 py-2 rounded-full text-on-surface-variant font-label text-xs font-bold hover:bg-surface-container-high transition-colors uppercase tracking-widest">
            View Syllabus
          </button>
          <button className="bg-surface-container-low px-4 py-2 rounded-full text-on-surface-variant font-label text-xs font-bold hover:bg-surface-container-high transition-colors uppercase tracking-widest">
            Export Session
          </button>
        </div>
      </section>

      {/* Chat History */}
      <div className="flex-1 flex flex-col gap-12 mb-40">
        {/* Student Message */}
        <div className="flex justify-end ml-12">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-primary px-6 py-4 rounded-t-3xl rounded-bl-3xl shadow-lg max-w-2xl"
          >
            <p className="text-on-primary font-body font-medium leading-relaxed">
              Can you explain the Fundamental Theorem of Calculus in a way that helps with exam preparation? I'm specifically struggling with how Part 1 and Part 2 connect.
            </p>
          </motion.div>
        </div>

        {/* Professor Response */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex mr-4 md:mr-12"
        >
          <div className="bg-white/90 backdrop-blur-xl border border-white/40 p-6 md:p-10 rounded-t-[2.5rem] rounded-br-[2.5rem] shadow-2xl w-full">
            {/* Identity */}
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center text-white">
                <BrainCircuit size={28} />
              </div>
              <div>
                <p className="font-headline font-bold text-lg text-on-surface">AI Professor Assistant</p>
                <p className="text-tertiary font-label text-[10px] font-black tracking-[0.2em] uppercase">Advanced Insights Engine</p>
              </div>
            </div>

            {/* Content Section */}
            <div className="space-y-10">
              <div className="space-y-4">
                <h3 className="font-headline text-xl font-extrabold text-primary">Definition & Concept</h3>
                <p className="text-on-surface font-body leading-relaxed text-lg">
                  The Fundamental Theorem of Calculus (FTC) serves as the "bridge" between two main pillars of calculus: differential calculus (slopes/rates) and integral calculus (areas/accumulation). It establishes that differentiation and integration are inverse processes of each other.
                </p>
              </div>

              {/* Key Principles List */}
              <div className="bg-surface-container-low p-8 rounded-3xl space-y-6">
                <h3 className="font-headline text-lg font-bold text-primary">Key Principles</h3>
                <div className="space-y-4">
                  {[
                    { title: 'FTC Part 1 (The Area Function)', text: 'Shows that if you integrate a continuous function, you get a new function whose derivative is the original function.' },
                    { title: 'FTC Part 2 (Evaluation)', text: 'Provides a practical shortcut to calculate a definite integral without using complex Riemann sums.' },
                    { title: 'The Connection', text: 'Part 1 defines the derivative of the integral, while Part 2 uses the antiderivative to evaluate the integral.' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <CheckCircle2 className="text-secondary shrink-0 mt-1" size={20} />
                      <p className="text-on-surface leading-relaxed text-sm">
                        <strong className="text-on-surface font-black uppercase text-[11px] tracking-wider block mb-0.5">{item.title}:</strong>
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Math Display */}
              <div className="font-mono bg-on-surface text-surface p-8 rounded-2xl border-l-[6px] border-tertiary shadow-xl overflow-x-auto">
                <div className="text-tertiary-container text-[10px] font-label font-black mb-4 uppercase tracking-[0.3em]">Mathematical Proof Syntax</div>
                <div className="text-2xl space-y-6 font-medium">
                  <div>F(x) = ∫<sub>a</sub><sup>x</sup> f(t) dt  ⇒ F'(x) = f(x)</div>
                  <div className="border-t border-white/10 pt-6">
                    ∫<sub>a</sub><sup>b</sup> f(x) dx = F(b) - F(a)
                  </div>
                </div>
              </div>

              {/* Example */}
              <div className="space-y-4">
                <h3 className="font-headline text-xl font-extrabold text-primary">Worked Example</h3>
                <div className="border-l-4 border-outline-variant/30 pl-8 py-2 italic text-on-surface-variant leading-relaxed font-semibold">
                  Find the area under f(x) = x² from x=1 to x=3.<br />
                  1. Find the antiderivative F(x): x³/3.<br />
                  2. Evaluate F(3) - F(1): (27/3) - (1/3) = 26/3 or 8.67 units².
                </div>
              </div>

              {/* Tip Box */}
              <div className="bg-secondary-container/20 border-2 border-dashed border-secondary-container p-8 rounded-3xl flex gap-6 items-start">
                <div className="p-3 bg-white rounded-2xl shadow-sm text-secondary">
                  <Lightbulb size={32} />
                </div>
                <div className="space-y-2">
                  <h4 className="font-headline font-black text-secondary uppercase tracking-widest text-xs">Exam Tip: Variable Bounds</h4>
                  <p className="text-on-surface font-body font-bold leading-relaxed">
                    Always watch out for the upper bound in FTC Part 1. If it's a function (like x²) rather than just x, you MUST apply the <span className="text-primary underline underline-offset-4 decoration-primary/50">Chain Rule</span> when differentiating the integral. This is a high-frequency exam trap!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Input Overlay */}
      <div className="fixed bottom-32 md:bottom-8 left-0 w-full px-4 md:px-8 z-40">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/90 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl p-3 flex flex-col gap-3 border border-white/50">
            {/* Quick Actions */}
            <div className="flex items-center gap-2 px-3 pt-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant rounded-full text-[10px] font-black uppercase tracking-widest transition-all">
                <Paperclip size={14} />
                Upload Notes
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant rounded-full text-[10px] font-black uppercase tracking-widest transition-all">
                <Book size={14} />
                Select Syllabus
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant rounded-full text-[10px] font-black uppercase tracking-widest transition-all">
                <Mic size={14} />
                Voice
              </button>
            </div>
            
            {/* Input Bar */}
            <div className="flex items-center gap-3 p-2 bg-surface-container-lowest rounded-[2rem] border border-outline-variant/10 shadow-inner">
              <input 
                type="text" 
                placeholder="Ask the AI Professor about calculus..."
                className="flex-1 bg-transparent border-none focus:ring-0 px-6 font-body font-semibold text-on-surface placeholder:text-on-surface-variant/40"
              />
              <button className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all">
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
