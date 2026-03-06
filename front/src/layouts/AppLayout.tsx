import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Sparkles, LayoutDashboard, Layers } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function AppLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-indigo-500/30 flex flex-col">
      {/* Header Navigation */}
      <header className="fixed top-0 inset-x-0 z-50 p-4 pointer-events-none flex justify-center md:justify-end">
        <nav className="pointer-events-auto flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-white/10 p-1.5 rounded-full shadow-2xl shadow-black/50">
          <NavLink to="/" current={location.pathname === '/'}>
            <Layers className="w-4 h-4" />
            <span className="hidden sm:inline">Ревью</span>
          </NavLink>
          <NavLink to="/collection" current={location.pathname === '/collection'}>
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline bg-gradient-to-r from-amber-200 to-amber-500 bg-clip-text text-transparent font-bold">
              Золотая коллекция
            </span>
          </NavLink>
          <NavLink to="/crm" current={location.pathname === '/crm'}>
            <LayoutDashboard className="w-4 h-4" />
            <span className="hidden sm:inline">CRM</span>
          </NavLink>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative pt-20">
        <Outlet />
      </main>
    </div>
  );
}

function NavLink({ to, current, children }: { to: string; current: boolean; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className={cn(
        "relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
        current 
          ? "text-white bg-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]" 
          : "text-slate-400 hover:text-white hover:bg-white/5"
      )}
    >
      {current && (
        <motion.div
          layoutId="nav-pill"
          className="absolute inset-0 rounded-full bg-white/5 border border-white/10"
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </Link>
  );
}
