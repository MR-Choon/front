import React from 'react';
import { Player } from '../types';
import { Hourglass, Footprints, Skull, Search, Filter } from 'lucide-react';
import { motion } from 'motion/react';

interface PlayerListProps {
  players: Player[];
}

/**
 * 플레이어 목록 컴포넌트: 서버의 플레이어 통계(플레이 시간, 거리, 죽음)를 표시합니다.
 */
export default function PlayerList({ players }: PlayerListProps) {
  const formatTime = (seconds: number) => {
    const totalMinutes = Math.floor(seconds / 60);
    if (totalMinutes < 60) return `${totalMinutes}분`;
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    if (hours < 24) return `${hours}h ${mins}분`;
    const days = Math.floor(hours / 24);
    const hrs = hours % 24;
    return `${days}d ${hrs}h`;
  };

  return (
    <div className="p-10 max-w-7xl mx-auto w-full space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 font-headline">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Player Statistics</h2>
          <p className="text-on-surface-variant text-[10px] mt-1 uppercase tracking-[0.2em] font-bold opacity-60">
            Total Players: {players.length} // Last Updated: {new Date().toLocaleTimeString()}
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
        {players.map((player, idx) => (
          <motion.div 
            key={`${player.name}-${idx}`}
            whileHover={{ y: -4 }}
            className="bg-surface p-6 rounded-2xl border border-outline-variant/10 group relative overflow-hidden"
          >
            {/* 상태 인디케이터 */}
            <div className="absolute top-0 right-0 w-1 h-full bg-primary"></div>
            
            <div className="flex items-start gap-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-xl border border-outline-variant/20 bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                  {player.name.charAt(0).toUpperCase()}
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary border-4 border-surface rounded-full"></div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-headline font-bold text-on-surface truncate">{player.name}</h3>
                <span className="text-[10px] text-on-surface-variant/40 font-mono">마인크래프트 플레이어</span>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-[9px] font-bold uppercase tracking-widest">
              <div className="flex items-center justify-between p-3 bg-surface-low rounded-lg">
                <div className="flex items-center gap-2">
                  <Hourglass size={14} className="text-primary" />
                  <span className="text-on-surface-variant/60">Play Time</span>
                </div>
                <span className="text-on-surface">{formatTime(player.playTime || 0)}</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-surface-low rounded-lg">
                <div className="flex items-center gap-2">
                  <Footprints size={14} className="text-tertiary" />
                  <span className="text-on-surface-variant/60">Distance</span>
                </div>
                <span className="text-on-surface">{player.walkDist || 0}m</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-surface-low rounded-lg">
                <div className="flex items-center gap-2">
                  <Skull size={14} className="text-error" />
                  <span className="text-on-surface-variant/60">Deaths</span>
                </div>
                <span className="text-on-surface">{player.deaths || 0}회</span>
              </div>
            </div>

            {player.lastSeen && (
              <div className="mt-4 pt-4 border-t border-outline-variant/10">
                <span className="text-[8px] text-on-surface-variant/40 uppercase tracking-widest">Last Seen</span>
                <span className="block text-[10px] text-on-surface/60 mt-1">{new Date(player.lastSeen).toLocaleString('ko-KR')}</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {players.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-on-surface-variant text-lg font-headline">플레이어 데이터를 불러오는 중입니다...</p>
          <p className="text-on-surface-variant/50 text-[10px] uppercase tracking-widest mt-2">
            마인크래프트 서버의 스코어보드가 아직 초기화되지 않았을 수 있습니다.
          </p>
        </div>
      )}
    </div>
  );
}
