import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Filter, ChevronDown, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockMemes, Meme } from '../data/mockData';
import { cn } from '../lib/utils';

export default function Collection() {
  const [memes] = useState<Meme[]>(mockMemes.concat(mockMemes).concat(mockMemes)); // Duplicate for grid demo

  return (
    <div className="flex-1 flex flex-col max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <Link to="/" className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-indigo-400 transition-colors mb-2 group">
            <ArrowLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
            Назад к модерации
          </Link>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent flex items-center gap-3">
            Золотые мемы <Flame className="w-8 h-8 text-orange-500 fill-orange-500/20" />
          </h1>
        </div>
      </header>

      {/* Sticky Filters Panel */}
      <div className="sticky top-24 z-30 mb-8 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl shadow-black/50">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-2 text-slate-300 font-medium">
            <Filter className="w-5 h-5 text-indigo-400" />
            <span>Фильтры</span>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <Select defaultValue="newest">
              <option value="newest">Сначала новые</option>
              <option value="oldest">Сначала старые</option>
              <option value="popular">Популярные</option>
            </Select>
            <Select defaultValue="all">
              <option value="all">Все категории</option>
              <option value="it">IT Юмор</option>
              <option value="animals">Животные</option>
              <option value="jokes">Анекдоты</option>
            </Select>
            <Select defaultValue="20" className="hidden sm:block">
              <option value="20">20 на странице</option>
              <option value="50">50 на странице</option>
              <option value="100">100 на странице</option>
            </Select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {memes.map((meme, i) => (
          <motion.div
            key={`${meme.id}-${i}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 flex flex-col aspect-[4/5]"
          >
            <div className="absolute top-3 right-3 z-10 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 text-[10px] font-bold tracking-wider uppercase text-amber-400 flex items-center gap-1">
              <Flame className="w-3 h-3 fill-amber-400" />
              Топ
            </div>
            
            <div className="flex-1 bg-black/40 flex items-center justify-center p-4 relative overflow-hidden">
              {meme.type === 'image' ? (
                <img 
                  src={meme.content} 
                  alt="Meme" 
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="text-lg font-medium text-center leading-relaxed text-slate-200 p-4 bg-slate-800/50 rounded-xl w-full h-full flex items-center justify-center border border-white/5">
                  {meme.content}
                </div>
              )}
            </div>
            
            <div className="p-4 border-t border-white/5 bg-slate-900/50 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  {meme.category}
                </span>
                <span className="text-xs text-slate-500">
                  {new Date(meme.dateAdded).toLocaleDateString('ru-RU')}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-12 flex items-center justify-center gap-2">
        <PaginationButton disabled>Пред.</PaginationButton>
        <PaginationButton active>1</PaginationButton>
        <PaginationButton>2</PaginationButton>
        <PaginationButton>3</PaginationButton>
        <span className="text-slate-500 px-2">...</span>
        <PaginationButton>10</PaginationButton>
        <PaginationButton>След.</PaginationButton>
      </div>
    </div>
  );
}

function Select({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative group flex-1 sm:flex-none">
      <select
        className={cn(
          "w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 pr-10 text-sm font-medium text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all cursor-pointer hover:bg-white/10",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none group-hover:text-slate-200 transition-colors" />
    </div>
  );
}

function PaginationButton({ active, disabled, children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      disabled={disabled}
      className={cn(
        "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
        active 
          ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 border border-indigo-400" 
          : disabled
            ? "bg-white/5 text-slate-600 cursor-not-allowed border border-white/5"
            : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/10"
      )}
      {...props}
    >
      {children}
    </button>
  );
}
