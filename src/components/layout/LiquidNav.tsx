import React from 'react';
import { Terminal, Box, Zap, Layers, FileText } from 'lucide-react';

const LiquidNav: React.FC = () => {
  const navItems = [
    { name: 'Editor', icon: <Terminal size={18} /> },
    { name: 'Agents', icon: <Zap size={18} /> },
    { name: 'Artifacts', icon: <Box size={18} /> },
    { name: 'Docs', icon: <FileText size={18} /> },
    { name: 'System', icon: <Layers size={18} /> },
  ];

  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="glass-panel rounded-full px-2 py-2 flex items-center gap-1 shadow-2xl" style={{ backdropFilter: 'blur(30px)', background: 'rgba(5, 5, 10, 0.6)' }}>
        {navItems.map((item) => (
          <button
            key={item.name}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all duration-300 group"
          >
            <span className="group-hover:text-cyan-400 transition-colors duration-300">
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
