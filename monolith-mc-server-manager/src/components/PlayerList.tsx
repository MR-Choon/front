import React from 'react';
import { Player } from '../types';
import { UserMinus, Shield, ShieldAlert, Search, Filter } from 'lucide-react';
import { motion } from 'motion/react';

interface PlayerListProps {
  players: Player[];
}

/**
 * 플레이어 목록 컴포넌트: 서버에 접속 중인 플레이어를 관리하고 정보를 확인합니다.
 */
export default function PlayerList({ players }: PlayerListProps) {
  return (
    <div className="p-10 max-w-7xl mx-auto w-full space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 font-headline">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Player Management</h2>
          <p className="text-on-surface-variant text-[10px] mt-1 uppercase tracking-[0.2em] font-bold opacity-60">
            Total Players: {players.length} // Online: {players.filter(p => p.isOnline).length}
          </p>
        </div>
        
        {/* 검색 및 필터 바 */}
        <div className="flex gap-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/40" />
            <input 
              type="text" 
              placeholder="플레이어 검색..." 
              className="bg-surface-low border border-outline-variant/10 pl-10 pr-4 py-2 rounded-lg text-xs focus:ring-1 focus:ring-primary/40 text-on-surface w-64"
            />
          </div>
          <button className="p-2 bg-surface-low border border-outline-variant/10 rounded-lg text-on-surface-variant hover:text-on-surface transition-colors">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* 플레이어 그리드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {players.map((player) => (
          <motion.div 
            key={player.id}
            whileHover={{ y: -4 }}
            className="bg-surface p-6 rounded-2xl border border-outline-variant/10 group relative overflow-hidden"
          >
            {/* 온라인 상태 인디케이터 */}
            <div className={`absolute top-0 right-0 w-1 h-full ${player.isOnline ? 'bg-primary' : 'bg-outline-variant/20'}`}></div>
            
            <div className="flex items-start gap-4">
              <div className="relative">
                <img 
                  src={player.avatarUrl} 
                  alt={player.name} 
                  className="w-14 h-14 rounded-xl border border-outline-variant/20"
                  referrerPolicy="no-referrer"
                />
                {player.isOnline && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary border-4 border-surface rounded-full"></div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-headline font-bold text-on-surface truncate">{player.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${
                    player.rank === 'Admin' ? 'bg-error/10 text-error' : 
                    player.rank === 'Moderator' ? 'bg-tertiary/10 text-tertiary' : 'bg-primary/10 text-primary'
                  }`}>
                    {player.rank}
                  </span>
                  <span className="text-[10px] text-on-surface-variant/40 font-mono truncate">{player.uuid.slice(0, 8)}...</span>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 text-[9px] font-bold uppercase tracking-widest text-on-surface-variant/60">
              <div>
                <span className="block opacity-40 mb-1">Joined At</span>
                <span className="text-on-surface">{player.joinedAt}</span>
              </div>
              <div>
                <span className="block opacity-40 mb-1">Location</span>
                <span className="text-on-surface">{player.location}</span>
              </div>
            </div>

            {/* 액션 버튼 */}
            <div className="mt-6 pt-6 border-t border-outline-variant/10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-surface-highest rounded-lg text-[9px] font-bold uppercase tracking-widest hover:bg-error/10 hover:text-error transition-all">
                <UserMinus size={12} /> Kick
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-surface-highest rounded-lg text-[9px] font-bold uppercase tracking-widest hover:bg-tertiary/10 hover:text-tertiary transition-all">
                <ShieldAlert size={12} /> Ban
              </button>
              <button className="p-2 bg-surface-highest rounded-lg hover:bg-primary/10 hover:text-primary transition-all">
                <Shield size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
