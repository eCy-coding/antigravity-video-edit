import React from 'react';
import LiquidNav from '../../components/layout/LiquidNav';
import GlassLayout from '../../components/layout/GlassLayout';
import MonacoEditorWrapper from '../editor/MonacoEditorWrapper';
import AgentOrchestrator from '../agents/AgentOrchestrator';
import StudioPanel from '../studio/StudioPanel';
import WorldView from '../world/WorldView';

const DashboardLayout: React.FC = () => {
    return (
        <GlassLayout>
            <div className="flex flex-col h-full w-full">
                <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-black/20 backdrop-blur-md z-50">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
                        <span className="font-mono font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                            ANTIGRAVITY OS
                        </span>
                    </div>
                </header>

                <main className="flex-1 p-6 flex gap-6 overflow-hidden relative z-10">
                    {/* Left Column: Code Editor */}
                    <div className="flex-[2] min-w-0 flex flex-col gap-4">
                        <MonacoEditorWrapper />
                    </div>

                    {/* Middle Column: Agent Orchestrator */}
                    <div className="flex-1 min-w-[300px] flex flex-col gap-4">
                        <AgentOrchestrator />
                    </div>

                    {/* Right Column: Studio Deck */}
                    <div className="flex-1 min-w-[300px] flex flex-col gap-4">
                        <StudioPanel />
                        {/* Phase 8: Global Operations (World View) */}
                        <div className="flex-1 min-h-[200px] border border-white/10 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                             <WorldView />
                        </div>
                    </div>
                </main>

                <LiquidNav />
            </div>
        </GlassLayout>
    );
};

export default DashboardLayout;
