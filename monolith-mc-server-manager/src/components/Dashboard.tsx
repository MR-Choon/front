import React from 'react';
import { motion } from 'motion/react';
import { ServerStats, LogEntry } from '../types';
import { RotateCcw, CloudDownload, Activity, Database, HardDrive } from 'lucide-react';

interface DashboardProps {
  stats: ServerStats;
  recentLogs: LogEntry[];
}

/**
 * 대시보드 컴포넌트: 서버의 주요 상태와 리소스 사용량을 시각적으로 보여줍니다.
 */
export default function Dashboard({ stats, recentLogs }: DashboardProps) {
  return (
    <div className="p-10 max-w-7xl mx-auto w-full space-y-10">
      {/* 메인 히어로 섹션 */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 bg-surface-high p-8 rounded-2xl relative overflow-hidden group border border-outline-variant/10">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <Activity size={120} className="text-on-surface" />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 bg-primary rounded-full animate-pulse shadow-[0_0_12px_rgba(130,219,126,0.5)]"></div>
              <span className="font-headline font-bold text-primary tracking-[0.2em] text-xs uppercase">Online</span>
            </div>
            <h2 className="text-5xl font-headline font-black text-on-surface mb-4 tracking-tighter">Monolith Survival</h2>
            <p className="text-on-surface-variant font-body max-w-md leading-relaxed">
              현재 서버 인스턴스가 최적의 상태로 구동 중입니다. 지난 24시간 동안 치명적인 오류가 감지되지 않았습니다.
            </p>
          </div>

          <div className="mt-12 flex items-end justify-between relative z-10">
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-surface-highest border border-outline-variant/20 hover:bg-primary hover:text-background transition-all text-[10px] font-bold uppercase tracking-widest rounded-lg">
                <RotateCcw size={14} />
                Restart
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-surface-highest border border-outline-variant/20 hover:bg-primary hover:text-background transition-all text-[10px] font-bold uppercase tracking-widest rounded-lg">
                <CloudDownload size={14} />
                Backups
              </button>
            </div>
            <div className="text-right">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mb-1">Uptime</span>
              <span className="text-2xl font-headline font-medium text-on-surface">{stats.uptime}</span>
            </div>
          </div>
        </div>

        {/* 플레이어 현황 서클 */}
        <div className="md:col-span-4 bg-surface-low p-8 flex flex-col justify-center items-center text-center rounded-2xl border border-outline-variant/10">
          <span className="text-[10px] uppercase tracking-[0.3em] text-on-surface-variant mb-6 font-bold">Active Players</span>
          <div className="relative w-32 h-32 mb-6">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-surface-highest" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="8"></circle>
              <circle 
                className="text-primary transition-all duration-1000 ease-out" 
                cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" 
                strokeWidth="8"
                strokeDasharray={364.4}
                strokeDashoffset={364.4 - (364.4 * (stats.onlinePlayers / stats.maxPlayers))}
                strokeLinecap="round"
              ></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-headline font-black">{stats.onlinePlayers}</span>
              <span className="text-[10px] text-on-surface-variant font-bold uppercase">/ {stats.maxPlayers}</span>
            </div>
          </div>
          <button className="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline transition-all">Manage Cluster</button>
        </div>
      </div>

      {/* 리소스 그리드 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ResourceCard 
          label="Processor Load" 
          value={`${stats.cpuUsage}%`} 
          progress={stats.cpuUsage} 
          subtext="AMD EPYC 7742 64-Core Processor"
          icon={<Activity size={14} />}
        />
        <ResourceCard 
          label="Memory Allocation" 
          value={`${stats.ramUsage}GB`} 
          total={`/${stats.ramTotal}GB`}
          progress={(stats.ramUsage / stats.ramTotal) * 100} 
          subtext="DDR4 ECC High Frequency"
          icon={<Database size={14} />}
        />
        <ResourceCard 
          label="Storage Usage" 
          value={`${stats.diskUsage}GB`} 
          total={`/${stats.diskTotal}GB`}
          progress={(stats.diskUsage / stats.diskTotal) * 100} 
          subtext="NVMe SSD Array - RAID 10"
          icon={<HardDrive size={14} />}
        />
      </div>

      {/* 하단 인사이트 섹션 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* 플레이어 활동 차트 시뮬레이션 */}
        <div className="lg:col-span-8 space-y-6">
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

function ResourceCard({ label, value, total, progress, subtext, icon }: any) {
  return (
    <div className="bg-surface p-6 rounded-xl border border-outline-variant/10">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <span className="text-on-surface-variant/60">{icon}</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{label}</span>
        </div>
        <span className="text-on-surface font-headline font-bold">
          {value}<span className="text-on-surface-variant/40">{total}</span>
        </span>
      </div>
      <div className="h-1.5 bg-surface-highest rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-primary" 
        />
      </div>
      <p className="mt-4 text-[9px] text-on-surface-variant uppercase tracking-widest font-bold opacity-40">{subtext}</p>
    </div>
  );
}
