import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, GraduationCap, Library, Settings, Bell, Plus } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-outline-variant/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-primary-container border-2 border-primary/20">
             <img 
              src="https://picsum.photos/seed/student/200/200" 
              alt="Alex" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-headline font-extrabold text-xl text-primary tracking-tight">
            The Academic Curator
          </span>
        </div>
        
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex gap-8">
            <NavLink to="/" className={({ isActive }) => `font-headline font-bold transition-colors ${isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}>
              Dashboard
            </NavLink>
            <NavLink to="/add-subjects" className={({ isActive }) => `font-headline font-bold transition-colors ${isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}>
              Curriculum
            </NavLink>
            <NavLink to="/ai-professor" className={({ isActive }) => `font-headline font-bold transition-colors ${isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}>
              AI Professor
            </NavLink>
          </nav>
          <button className="p-2 text-primary hover:bg-surface-container transition-colors rounded-full relative">
            <Bell size={24} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-surface"></span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-32 md:pb-8">
        {children}
      </main>

      {/* Bottom Nav (Mobile) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 px-4 pb-8 pt-3 bg-white/80 backdrop-blur-xl shadow-lg rounded-t-3xl flex justify-around items-center border-t border-outline-variant/10">
        <NavLink to="/" className={({ isActive }) => `flex flex-col items-center gap-1 px-5 py-2 rounded-2xl transition-all ${isActive ? 'bg-surface-container-high text-primary' : 'text-on-surface-variant'}`}>
          {({ isActive }) => (
            <>
              <LayoutDashboard size={24} fill={isActive ? 'currentColor' : 'none'} />
              <span className="text-[11px] font-bold font-body">Dashboard</span>
            </>
          )}
        </NavLink>
        <NavLink to="/ai-professor" className={({ isActive }) => `flex flex-col items-center gap-1 px-5 py-2 rounded-2xl transition-all ${isActive ? 'bg-surface-container-high text-primary' : 'text-on-surface-variant'}`}>
          {({ isActive }) => (
            <>
              <GraduationCap size={24} fill={isActive ? 'currentColor' : 'none'} />
              <span className="text-[11px] font-bold font-body">AI Professor</span>
            </>
          )}
        </NavLink>
        <NavLink to="/library" className={({ isActive }) => `flex flex-col items-center gap-1 px-5 py-2 rounded-2xl transition-all ${isActive ? 'bg-surface-container-high text-primary' : 'text-on-surface-variant'}`}>
          {({ isActive }) => (
            <>
              <Library size={24} fill={isActive ? 'currentColor' : 'none'} />
              <span className="text-[11px] font-bold font-body">Library</span>
            </>
          )}
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => `flex flex-col items-center gap-1 px-5 py-2 rounded-2xl transition-all ${isActive ? 'bg-surface-container-high text-primary' : 'text-on-surface-variant'}`}>
          {({ isActive }) => (
            <>
              <Settings size={24} fill={isActive ? 'currentColor' : 'none'} />
              <span className="text-[11px] font-bold font-body">Settings</span>
            </>
          )}
        </NavLink>
      </nav>

      {/* Floating Action Button */}
      <button className="fixed bottom-32 md:bottom-12 right-6 md:right-12 w-16 h-16 bg-gradient-to-br from-primary to-primary-dim text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 group">
        <Plus size={32} />
        <span className="absolute right-full mr-4 px-4 py-2 bg-on-surface text-surface text-sm font-bold rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Schedule Study
        </span>
      </button>
    </div>
  );
}
