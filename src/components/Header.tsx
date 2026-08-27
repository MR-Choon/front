import React from 'react';
import { RefreshCw, Bell, Power, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { ServerStats } from '../types';

interface HeaderProps {
  stats: ServerStats;
  onRefresh?: () => void;
}

/**
 * 헤더 컴포넌트: 서버의 실시간 상태 요약과 전원 제어 버튼을 포함합니다.
 */
export default function Header({ stats, onRefresh }: HeaderProps) {
  return (
    <header className="h-16 sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-outline-variant/15 flex items-center justify-between px-8 font-headline">
      <div className="flex items-center gap-8">
        <span className="text-lg font-black text-on-surface uppercase tracking-tight">{stats.serverName}</span>
        
        {/* 실시간 리소스 요약 (데스크탑 전용) */}
        <div className="hidden lg:flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <span className="text-on-surface-variant/40">CPU:</span>
            <span className="text-primary">{stats.cpuUsage}%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-on-surface-variant/40">RAM:</span>
            <span className="text-on-surface">{stats.ramUsage}GB</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-on-surface-variant/40">Online:</span>
            <span className="text-primary">{stats.onlinePlayers}/{stats.maxPlayers}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* 유틸리티 버튼 */}
        <div className="flex items-center gap-2">
          <button 
            onClick={onRefresh}
            className="p-2 text-on-surface-variant hover:text-on-surface transition-colors hover:bg-surface-low rounded-lg"
            title="통계 갱신"
          >
            <RefreshCw size={18} />
          </button>
          <div className="relative">
            <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
              <Bell size={18} />
            </button>
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-primary rounded-full"></span>
          </div>
        </div>

        {/* 서버 제어 버튼 */}
        <div className="flex items-center gap-3">
          <motion.button 
            whileTap={{ scale: 0.95 }}
            className="px-4 py-1.5 bg-error/10 text-error text-[10px] font-bold rounded border border-error/20 uppercase tracking-widest hover:bg-error/20 transition-all"
          >
            Stop
          </motion.button>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            className="px-4 py-1.5 bg-primary text-background text-[10px] font-bold rounded uppercase tracking-widest hover:opacity-90 transition-all flex items-center gap-2"
          >
            <Play size={12} fill="currentColor" />
            Start Server
          </motion.button>
        </div>

        {/* 유저 아바타 */}
        <img 
          src="https://picsum.photos/seed/admin/64/64" 
          alt="Admin" 
          className="w-8 h-8 rounded-full border border-outline-variant/30"
          referrerPolicy="no-referrer"
        />
      </div>
    </header>
  );
}
