import React from 'react';
import { Terminal, Box, Zap, Layers, FileText, Ghost } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';
import type { AppView } from '../../types/app';

const LiquidNav: React.FC = () => {
  const { currentView, setCurrentView } = useProject();

  const navItems: { name: string, icon: React.ReactNode, id: AppView }[] = [
    { id: 'editor', name: 'Editor', icon: <Terminal size={18} /> },
    { id: 'agents', name: 'Agents', icon: <Zap size={18} /> },
    { id: 'artifacts', name: 'Artifacts', icon: <Box size={18} /> },
    { id: 'docs', name: 'Docs', icon: <FileText size={18} /> },
    { id: 'animal-farm', name: 'Hayvan Çiftliği', icon: <Ghost size={18} /> },
    { id: 'system', name: 'System', icon: <Layers size={18} /> },
  ];

  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="glass-panel rounded-full px-2 py-2 flex items-center gap-1 shadow-2xl" style={{ backdropFilter: 'blur(30px)', background: 'rgba(5, 5, 10, 0.6)' }}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 group ${
                currentView === item.id
                ? 'bg-white/10 text-cyan-400 shadow-[inset_0_0_10px_rgba(255,255,255,0.05)]'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <span className={`${currentView === item.id ? 'text-cyan-400' : 'group-hover:text-cyan-400'} transition-colors duration-300`}>
              {item.icon}
            </span>
            <span>{item.name}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default LiquidNav;
