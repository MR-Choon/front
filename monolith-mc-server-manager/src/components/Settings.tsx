import React, { useState } from 'react';
import { 
  Save, 
  RefreshCw, 
  Globe, 
  ShieldCheck, 
  Gamepad2, 
  Users, 
  HardDrive, 
  Cpu 
} from 'lucide-react';
import { motion } from 'motion/react';

/**
 * 설정 컴포넌트: 서버의 각종 환경 설정을 관리합니다.
 */
export default function Settings() {
  const [serverName, setServerName] = useState('MONOLITH MC Survival');
  const [maxPlayers, setMaxPlayers] = useState(100);
  const [difficulty, setDifficulty] = useState('Normal');
  const [whitelist, setWhitelist] = useState(true);
  const [pvp, setPvp] = useState(true);
  const [motd, setMotd] = useState('Welcome to the Monolith Survival Core!');

  return (
    <div className="p-10 max-w-5xl mx-auto w-full space-y-12">
      {/* 헤더 섹션 */}
      <div className="flex items-end justify-between font-headline">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Server Settings</h2>
          <p className="text-on-surface-variant text-[10px] mt-1 uppercase tracking-[0.2em] font-bold opacity-60">
            Configure your core server properties
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-highest rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-surface-high transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-primary text-background rounded-lg text-[10px] font-bold uppercase tracking-widest hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
            <Save size={14} /> Save Changes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* 기본 설정 카드 */}
        <div className="md:col-span-2 space-y-6">
          <section className="bg-surface p-8 rounded-2xl border border-outline-variant/10 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-outline-variant/10">
              <Globe size={18} className="text-primary" />
              <h3 className="font-headline font-bold text-sm uppercase tracking-widest">General Configuration</h3>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">Server Name</label>
                <input 
                  type="text" 
                  value={serverName}
                  onChange={(e) => setServerName(e.target.value)}
                  className="w-full bg-surface-low border border-outline-variant/10 px-4 py-3 rounded-xl text-sm focus:ring-1 focus:ring-primary/40 outline-none transition-all"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">Message of the Day (MOTD)</label>
                <textarea 
                  value={motd}
                  onChange={(e) => setMotd(e.target.value)}
                  rows={2}
                  className="w-full bg-surface-low border border-outline-variant/10 px-4 py-3 rounded-xl text-sm focus:ring-1 focus:ring-primary/40 outline-none transition-all resize-none"
                />
              </div>
            </div>
          </section>

          <section className="bg-surface p-8 rounded-2xl border border-outline-variant/10 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-outline-variant/10">
              <Gamepad2 size={18} className="text-tertiary" />
              <h3 className="font-headline font-bold text-sm uppercase tracking-widest">Gameplay Rules</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">Difficulty</label>
                <select 
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full bg-surface-low border border-outline-variant/10 px-4 py-3 rounded-xl text-sm focus:ring-1 focus:ring-primary/40 outline-none transition-all appearance-none"
                >
                  <option>Peaceful</option>
                  <option>Easy</option>
                  <option>Normal</option>
                  <option>Hard</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">Max Players</label>
                <input 
                  type="number" 
                  value={maxPlayers}
                  onChange={(e) => setMaxPlayers(parseInt(e.target.value))}
                  className="w-full bg-surface-low border border-outline-variant/10 px-4 py-3 rounded-xl text-sm focus:ring-1 focus:ring-primary/40 outline-none transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-4">
              <div className="flex items-center justify-between p-4 bg-surface-low rounded-xl border border-outline-variant/5">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={16} className="text-primary" />
                  <div>
                    <p className="text-xs font-bold text-on-surface">Whitelist</p>
                    <p className="text-[9px] text-on-surface-variant/60 uppercase tracking-wider">Only allowed players can join</p>
                  </div>
                </div>
                <button 
                  onClick={() => setWhitelist(!whitelist)}
                  className={`w-12 h-6 rounded-full transition-all relative ${whitelist ? 'bg-primary' : 'bg-outline-variant/20'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${whitelist ? 'right-1' : 'left-1'}`}></div>
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-surface-low rounded-xl border border-outline-variant/5">
                <div className="flex items-center gap-3">
                  <Gamepad2 size={16} className="text-error" />
                  <div>
                    <p className="text-xs font-bold text-on-surface">PVP Enabled</p>
                    <p className="text-[9px] text-on-surface-variant/60 uppercase tracking-wider">Allow players to fight each other</p>
                  </div>
                </div>
                <button 
                  onClick={() => setPvp(!pvp)}
                  className={`w-12 h-6 rounded-full transition-all relative ${pvp ? 'bg-error' : 'bg-outline-variant/20'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${pvp ? 'right-1' : 'left-1'}`}></div>
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* 사이드바 정보 카드 */}
        <div className="space-y-6">
          <div className="bg-surface p-6 rounded-2xl border border-outline-variant/10">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60 mb-4">System Info</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <HardDrive size={16} className="text-on-surface-variant/40" />
                <div>
                  <p className="text-[10px] font-bold text-on-surface">Java Version</p>
                  <p className="text-[10px] text-on-surface-variant/60">OpenJDK 17.0.8</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Cpu size={16} className="text-on-surface-variant/40" />
                <div>
                  <p className="text-[10px] font-bold text-on-surface">Server Core</p>
                  <p className="text-[10px] text-on-surface-variant/60">Paper-1.20.1 (Build 196)</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users size={16} className="text-on-surface-variant/40" />
                <div>
                  <p className="text-[10px] font-bold text-on-surface">IP Address</p>
                  <p className="text-[10px] text-on-surface-variant/60">192.168.1.100:25565</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-highest/30 p-6 rounded-2xl border border-dashed border-outline-variant/20">
            <p className="text-[10px] font-bold text-on-surface-variant leading-relaxed italic opacity-60">
              "설정 변경 후에는 서버를 재시작해야 적용되는 항목이 있을 수 있습니다. 주의해서 변경해 주세요."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
