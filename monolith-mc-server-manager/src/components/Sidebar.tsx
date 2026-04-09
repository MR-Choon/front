import React from 'react';
import { 
  LayoutDashboard, 
  Terminal, 
  Users, 
  Puzzle, 
  Settings, 
  HelpCircle, 
  Zap 
} from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

/**
 * 사이드바 컴포넌트: 애플리케이션의 주요 네비게이션을 담당합니다.
 */
export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: '대시보드', icon: LayoutDashboard },
    { id: 'console', label: '콘솔', icon: Terminal },
    { id: 'players', label: '플레이어', icon: Users },
    { id: 'settings', label: '설정', icon: Settings },
  ];

  return (
    <nav className="fixed left-0 top-0 h-full w-64 bg-background border-r border-outline-variant/15 flex flex-col z-50 font-headline">
      {/* 로고 섹션 */}
      <div className="p-8">
        <h1 className="text-2xl font-bold uppercase tracking-widest text-on-surface">MONOLITH MC</h1>
        <p className="text-[10px] text-on-surface-variant/60 tracking-widest uppercase mt-1">Survival Core v1.20</p>
      </div>

      {/* 메뉴 리스트 */}
      <div className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 group ${
                isActive 
                  ? 'bg-surface-highest text-primary border-l-4 border-primary-container' 
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-primary' : 'group-hover:text-on-surface'} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* 하단 액션 섹션 */}
      <div className="p-4 mt-auto">
        <div className="bg-surface-low p-4 rounded-xl mb-6 border border-outline-variant/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <Zap size={14} className="text-primary" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface">빠른 작업</span>
          </div>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            className="w-full py-2 bg-primary text-background font-bold text-[10px] rounded uppercase tracking-widest hover:opacity-90 transition-opacity"
          >
            서버 재부팅
          </motion.button>
        </div>
        
        <button className="w-full flex items-center gap-4 px-4 py-3 text-on-surface-variant hover:text-on-surface transition-colors">
          <HelpCircle size={20} />
          <span className="font-medium text-sm">고객 지원</span>
        </button>
      </div>
    </nav>
  );
}
