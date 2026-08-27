import React from 'react';
import { motion } from 'motion/react';
import { ServerStats, LogEntry, Player } from '../types';
import { RotateCcw, Activity, Hourglass, Footprints, Skull } from 'lucide-react';

interface DashboardProps {
  stats: ServerStats;
  recentLogs: LogEntry[];
  players?: Player[];
  onRefresh?: () => void;
}

/**
 * 대시보드 컴포넌트: 서버의 주요 상태와 리소스 사용량을 시각적으로 보여줍니다.
 */
export default function Dashboard({ stats, recentLogs, players = [], onRefresh }: DashboardProps) {
  const safeMaxPlayers = stats.maxPlayers || 1;
  const formatPlayTime = (seconds: number) => {
    const totalMinutes = Math.floor(seconds / 60);
    if (totalMinutes < 60) return `${totalMinutes}m`;

    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    if (hours < 24) return `${hours}h ${mins}m`;

    const days = Math.floor(hours / 24);
    const hrs = hours % 24;
    return `${days}d ${hrs}h`;
  };
  
  // 플레이어 통계 계산
  const topPlayersByPlayTime = [...players]
    .sort((a, b) => (b.playTime || 0) - (a.playTime || 0))
    .slice(0, 3);
  
  const totalPlayTime = players.reduce((sum, p) => sum + (p.playTime || 0), 0);
  const totalDistance = players.reduce((sum, p) => sum + (p.walkDist || 0), 0);
  const totalDeaths = players.reduce((sum, p) => sum + (p.deaths || 0), 0);
  return (
    <div className="p-10 max-w-7xl mx-auto w-full space-y-10">

      {/* 플레이어 통계 섹션 */}
      {players.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-surface-low p-6 rounded-xl border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-4">
              <Hourglass size={16} className="text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Total Play Time</span>
            </div>
            <span className="text-3xl font-headline font-bold text-on-surface">
              {formatPlayTime(totalPlayTime)}
            </span>
            <span className="text-[9px] text-on-surface-variant/60 uppercase tracking-widest mt-2 block">All Players Combined</span>
          </div>
          
          <div className="bg-surface-low p-6 rounded-xl border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-4">
              <Footprints size={16} className="text-tertiary" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Total Distance</span>
            </div>
            <span className="text-3xl font-headline font-bold text-on-surface">
              {(totalDistance / 1000).toFixed(1)}km
            </span>
            <span className="text-[9px] text-on-surface-variant/60 uppercase tracking-widest mt-2 block">All Players Combined</span>
          </div>
          
          <div className="bg-surface-low p-6 rounded-xl border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-4">
              <Skull size={16} className="text-error" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Total Deaths</span>
            </div>
            <span className="text-3xl font-headline font-bold text-on-surface">{totalDeaths}</span>
            <span className="text-[9px] text-on-surface-variant/60 uppercase tracking-widest mt-2 block">All Players Combined</span>
          </div>
          
          <div className="bg-surface-low p-6 rounded-xl border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-4">
              <Activity size={16} className="text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Avg Play Time</span>
            </div>
            <span className="text-3xl font-headline font-bold text-on-surface">
              {formatPlayTime(Math.floor(totalPlayTime / players.length))}
            </span>
            <span className="text-[9px] text-on-surface-variant/60 uppercase tracking-widest mt-2 block">Per Player</span>
          </div>
        </div>
      )}

      {/* 상위 플레이어 및 최근 이벤트 섹션 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* 상위 플레이어 또는 플레이어 활동 차트 */}
        <div className="lg:col-span-8 space-y-6">
          {topPlayersByPlayTime.length > 0 ? (
            <>
              <div>
                <h3 className="text-xl font-headline font-bold text-on-surface uppercase tracking-tight">Top Players By Play Time</h3>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest opacity-60">Most active players on the server</p>
              </div>
              <div className="space-y-3">
                {topPlayersByPlayTime.map((player, idx) => (
                  <div key={`${player.name}-${idx}`} className="bg-surface-low p-4 rounded-lg border border-outline-variant/10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center font-bold text-primary text-sm">
                        #{idx + 1}
                      </div>
                      <div>
                        <span className="text-sm font-headline font-bold text-on-surface">{player.name}</span>
                        <span className="text-[9px] text-on-surface-variant/60 uppercase tracking-widest ml-2">{player.walkDist || 0}m walked</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-headline font-bold text-primary">{formatPlayTime(player.playTime || 0)}</span>
                      <span className="text-[9px] text-on-surface-variant/60 block uppercase tracking-widest">play time</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-xl font-headline font-bold text-on-surface uppercase tracking-tight">Player Activity</h3>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest opacity-60">Real-time player trajectory (24h period)</p>
                </div>
                <div className="flex gap-4 text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">
                  <span className="flex items-center gap-2"><div className="w-2 h-2 bg-primary"></div> Current</span>
                  <span className="flex items-center gap-2"><div className="w-2 h-2 bg-outline-variant"></div> Average</span>
                </div>
              </div>
              <div className="bg-surface-lowest h-64 w-full p-8 rounded-xl relative flex items-end gap-1 border border-outline-variant/10">
                {[25, 35, 20, 45, 65, 55, 85, 100, 90, 75, 45, 35, 55, 25, 45, 70, 90, 100].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: i * 0.05, duration: 0.5 }}
                    className={`flex-1 rounded-t-sm ${i === 17 ? 'bg-primary' : 'bg-primary/20'}`}
                  />
                ))}
                <div className="absolute bottom-2 left-8 right-8 flex justify-between text-[8px] text-on-surface-variant/40 uppercase tracking-widest font-bold">
                  <span>00:00</span>
                  <span>06:00</span>
                  <span>12:00</span>
                  <span>18:00</span>
                  <span>NOW</span>
                </div>
              </div>
            </>
          )}
        </div>
        {/* 플레이어 활동 차트 시뮬레이션 - 백업 (비활용) */}
        <div className="lg:col-span-8 space-y-6 hidden">
          <div className="flex justify-between items-end">
            <div>
              <h3 className="text-xl font-headline font-bold text-on-surface uppercase tracking-tight">Player Activity</h3>
              <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest opacity-60">Real-time player trajectory (24h period)</p>
            </div>
            <div className="flex gap-4 text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">
              <span className="flex items-center gap-2"><div className="w-2 h-2 bg-primary"></div> Current</span>
              <span className="flex items-center gap-2"><div className="w-2 h-2 bg-outline-variant"></div> Average</span>
            </div>
          </div>
          <div className="bg-surface-lowest h-64 w-full p-8 rounded-xl relative flex items-end gap-1 border border-outline-variant/10">
            {[25, 35, 20, 45, 65, 55, 85, 100, 90, 75, 45, 35, 55, 25, 45, 70, 90, 100].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className={`flex-1 rounded-t-sm ${i === 17 ? 'bg-primary' : 'bg-primary/20'}`}
              />
            ))}
            <div className="absolute bottom-2 left-8 right-8 flex justify-between text-[8px] text-on-surface-variant/40 uppercase tracking-widest font-bold">
              <span>00:00</span>
              <span>06:00</span>
              <span>12:00</span>
              <span>18:00</span>
              <span>NOW</span>
            </div>
          </div>
        </div>

        {/* 최근 시스템 이벤트 */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-xl font-headline font-bold text-on-surface uppercase tracking-tight">System Events</h3>
          <div className="bg-surface-low rounded-xl divide-y divide-outline-variant/10 overflow-hidden border border-outline-variant/10">
            {recentLogs.slice(0, 4).map((log, i) => (
              <div key={i} className="p-4 flex gap-4 hover:bg-surface transition-colors group cursor-default">
                <div className={`w-10 h-10 shrink-0 flex items-center justify-center rounded-lg ${
                  log.level === 'ERROR' ? 'bg-error/10 text-error' : 
                  log.level === 'WARN' ? 'bg-tertiary/10 text-tertiary' : 'bg-primary/10 text-primary'
                }`}>
                  <Activity size={16} />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-xs font-bold text-on-surface tracking-tight">{log.message}</span>
                  <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-medium opacity-60">{log.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full py-3 bg-surface-highest border border-outline-variant/10 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-surface-high transition-colors rounded-lg">
            View All Logs
          </button>
        </div>
      </div>
    </div>
  );
}
