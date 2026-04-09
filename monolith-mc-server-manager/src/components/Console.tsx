import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, Download, Trash2, Send } from 'lucide-react';
import { LogEntry, ServerStats } from '../types';
import { motion } from 'motion/react';

interface ConsoleProps {
  logs: LogEntry[];
  stats: ServerStats;
}

/**
 * 콘솔 컴포넌트: 서버 터미널 로그를 실시간으로 보여주고 명령어를 입력할 수 있습니다.
 */
export default function Console({ logs, stats }: ConsoleProps) {
  const [command, setCommand] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // 로그가 추가될 때마다 하단으로 자동 스크롤
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;
    // 실제 환경에서는 여기서 API 호출을 통해 서버에 명령어를 전달합니다.
    console.log('Sending command:', command);
    setCommand('');
  };

  return (
    <div className="p-10 max-w-7xl mx-auto w-full h-[calc(100vh-64px)] flex flex-col gap-8">
      <div className="flex items-center justify-between font-headline">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Terminal Console</h2>
          <p className="text-on-surface-variant text-[10px] mt-1 uppercase tracking-[0.2em] font-bold opacity-60">
            Node: us-east-core-01 // PID: 8842
          </p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-highest rounded-lg text-[10px] font-bold text-on-surface/80 hover:bg-surface-high transition-colors uppercase tracking-widest border border-outline-variant/10">
            <Download size={14} /> Export Logs
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-highest rounded-lg text-[10px] font-bold text-on-surface/80 hover:bg-surface-high transition-colors uppercase tracking-widest border border-outline-variant/10">
            <Trash2 size={14} /> Clear
          </button>
        </div>
      </div>

      {/* 터미널 윈도우 */}
      <div className="flex-1 flex flex-col bg-surface-lowest rounded-2xl border border-outline-variant/10 shadow-2xl overflow-hidden">
        {/* 터미널 헤더 */}
        <div className="px-6 py-3 bg-surface flex items-center gap-4 border-b border-outline-variant/10">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-error/40"></div>
            <div className="w-3 h-3 rounded-full bg-tertiary/40"></div>
            <div className="w-3 h-3 rounded-full bg-primary/40"></div>
          </div>
          <div className="h-4 w-px bg-outline-variant/30 mx-2"></div>
          <div className="text-[10px] font-mono text-on-surface-variant/50 uppercase tracking-widest font-bold">
            bash — node-admin@monolith — 80x24
          </div>
        </div>

        {/* 로그 영역 */}
        <div 
          ref={scrollRef}
          className="flex-1 p-8 font-mono text-xs overflow-y-auto leading-relaxed space-y-2 custom-scrollbar"
        >
          {logs.map((log, i) => (
            <div key={i} className="flex gap-6 group">
              <span className="text-on-surface-variant/30 shrink-0 select-none">{log.timestamp}</span>
              <span className={`font-bold shrink-0 ${
                log.level === 'INFO' ? 'text-primary' : 
                log.level === 'WARN' ? 'text-tertiary' : 
                log.level === 'ERROR' ? 'text-error' : 'text-on-surface-variant/60'
              }`}>
                [{log.level}]
              </span>
              <span className="text-on-surface/80 break-all">{log.message}</span>
            </div>
          ))}
          <div className="flex gap-6 animate-pulse">
            <span className="text-on-surface-variant/30 shrink-0">14:12:05</span>
            <span className="text-primary font-bold">[INFO]</span>
            <span className="text-on-surface/80">서버가 명령을 기다리는 중입니다...</span>
            <span className="w-1.5 h-4 bg-primary/40 ml-1"></span>
          </div>
        </div>

        {/* 입력 푸터 */}
        <form onSubmit={handleSend} className="p-6 bg-surface border-t border-outline-variant/10 flex gap-4">
          <div className="flex-1 relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm font-mono opacity-50">/</span>
            <input 
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              className="w-full bg-surface-lowest border border-outline-variant/10 pl-8 pr-4 py-4 rounded-lg text-xs font-mono focus:ring-1 focus:ring-primary/40 placeholder:text-on-surface-variant/30 text-on-surface transition-all" 
              placeholder="명령어를 입력하세요 (예: stop, help, list)..." 
              type="text"
            />
          </div>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="px-8 py-4 bg-primary text-background font-bold uppercase tracking-widest text-[10px] rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <span>Send</span>
            <Send size={14} />
          </motion.button>
        </form>
      </div>
    </div>
  );
}
