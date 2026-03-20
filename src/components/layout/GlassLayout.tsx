import React from 'react';
import LiquidNav from './LiquidNav';

interface GlassLayoutProps {
  children: React.ReactNode;
}

const GlassLayout: React.FC<GlassLayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-deep text-white">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div 
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full opacity-20 blur-[120px]"
          style={{ background: 'radial-gradient(circle, var(--neon-purple), transparent)' }} 
        />
        <div 
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-10 blur-[150px]"
          style={{ background: 'radial-gradient(circle, var(--neon-cyan), transparent)' }} 
        />
        <div 
          className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full opacity-10 blur-[100px]"
          style={{ background: 'radial-gradient(circle, var(--neon-pink), transparent)' }} 
        />
      </div>

      {/* Navigation */}
      <LiquidNav />

      {/* Main Content Area */}
      <main className="relative z-10 w-full h-screen pt-24 pb-8 px-8 flex flex-col">
        <div className="flex-1 glass-panel rounded-3xl p-8 overflow-auto border border-white/5 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none rounded-3xl" />
            {children}
        </div>
      </main>
    </div>
  );
};

export default GlassLayout;
