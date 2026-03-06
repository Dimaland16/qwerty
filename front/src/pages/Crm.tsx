import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Link as LinkIcon, Edit2, Trash2, CheckCircle2, XCircle, Settings, Users, BarChart3 } from 'lucide-react';
import { mockChannels, Channel } from '../data/mockData';
import { cn } from '../lib/utils';

export default function Crm() {
  const [channels, setChannels] = useState<Channel[]>(mockChannels);
  const [newUrl, setNewUrl] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl) return;
    
    const newChannel: Channel = {
      id: Date.now().toString(),
      name: 'Новый Канал',
      url: newUrl,
      status: 'active',
      avatarUrl: `https://picsum.photos/seed/${Date.now()}/100/100`
    };
    
    setChannels([newChannel, ...channels]);
    setNewUrl('');
  };

  const handleDelete = (id: string) => {
    setChannels(channels.filter(c => c.id !== id));
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 gap-8">
      {/* Sidebar Navigation (Desktop) */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 space-y-2">
        <div className="mb-8 px-4">
          <h2 className="text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <Settings className="w-6 h-6 text-indigo-500" />
            Админка
          </h2>
        </div>
        
        <nav className="space-y-1">
          <SidebarLink icon={<LinkIcon />} label="Источники (Telegram)" active />
          <SidebarLink icon={<Users />} label="Модераторы" />
          <SidebarLink icon={<BarChart3 />} label="Статистика" />
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 mb-2">
            Управление источниками
          </h1>
          <p className="text-slate-400 text-lg">
            Добавляйте и редактируйте Telegram-каналы для парсинга мемов.
          </p>
        </header>

        {/* Add Channel Block */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8 shadow-xl shadow-black/20 backdrop-blur-md">
          <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <LinkIcon className="h-5 w-5 text-slate-500" />
              </div>
              <input
                type="url"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://t.me/durov"
                className="block w-full pl-11 pr-4 py-3 bg-slate-900/50 border border-white/10 rounded-xl text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all sm:text-sm"
                required
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 shadow-lg shadow-indigo-500/30 transition-all active:scale-95"
            >
              <Plus className="w-5 h-5 mr-2" />
              Добавить канал
            </button>
          </form>
        </div>

        {/* Channels List */}
        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-xl shadow-black/20 backdrop-blur-md">
          <div className="px-6 py-4 border-b border-white/10 bg-white/5">
            <h3 className="text-lg font-medium text-slate-200">Подключенные каналы</h3>
          </div>
          <ul className="divide-y divide-white/10">
            {channels.map((channel, i) => (
              <motion.li 
                key={channel.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group flex items-center justify-between px-6 py-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center min-w-0 gap-4">
                  <div className="shrink-0 h-12 w-12 rounded-full bg-slate-800 border border-white/10 overflow-hidden flex items-center justify-center">
                    {channel.avatarUrl ? (
                      <img src={channel.avatarUrl} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <span className="text-lg font-bold text-slate-400">{channel.name.charAt(0)}</span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-200 truncate">
                      {channel.name}
                    </p>
                    <p className="text-sm text-slate-500 truncate">
                      <a href={channel.url} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">
                        {channel.url}
                      </a>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 shrink-0 ml-4">
                  <div className="hidden sm:flex items-center gap-1.5">
                    {channel.status === 'active' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                        Активен
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-500/10 text-slate-400 border border-slate-500/20">
                        <XCircle className="w-3.5 h-3.5 mr-1" />
                        Неактивен
                      </span>
                    )}
                  </div>
                  
                  {/* Actions (visible on hover) */}
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-400/10 rounded-lg transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(channel.id)}
                      className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.li>
            ))}
            
            {channels.length === 0 && (
              <li className="px-6 py-12 text-center">
                <p className="text-slate-500">Нет подключенных каналов.</p>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

function SidebarLink({ icon, label, active }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <a
      href="#"
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
        active 
          ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
          : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
      )}
    >
      <span className={cn("w-5 h-5", active ? "text-indigo-400" : "text-slate-500")}>
        {icon}
      </span>
      {label}
    </a>
  );
}
