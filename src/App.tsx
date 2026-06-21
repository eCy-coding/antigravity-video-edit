
import GlassLayout from './components/layout/GlassLayout';
import MonacoEditorWrapper from './features/editor/MonacoEditorWrapper';
import AgentOrchestrator from './features/agents/AgentOrchestrator';
import StudioPanel from './features/studio/StudioPanel';
import DocUniverseScene from './features/docs/DocUniverse';
import AnimalFarmView from './features/animal-farm/AnimalFarmView';
import { useProject } from './context/ProjectContext';
import './index.css';

function App() {
  const { fileName, isAgentWriting, currentView } = useProject();

  const renderView = () => {
    switch (currentView) {
      case 'editor':
        return (
          <div className="flex h-full gap-6">
            {/* Left Panel: Editor */}
            <div className="flex-[2] h-full flex flex-col">
              <div className="flex items-center justify-between mb-4 px-2">
                <h2 className="text-lg font-bold font-mono text-white/90">{fileName}</h2>
                <div className="flex items-center gap-3">
                  {isAgentWriting && (
                    <span className="text-[10px] text-purple-400 font-mono animate-pulse flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                      NEURAL_REWRITE_ACTIVE
                    </span>
                  )}
                  <span className="text-xs text-cyan-400 font-mono bg-cyan-900/30 px-2 py-1 rounded">Read-Only</span>
                </div>
              </div>
              <div className="flex-1 min-h-0">
                 <MonacoEditorWrapper />
              </div>
            </div>

            {/* Center Panel: Agents */}
            <div className="flex-1 h-full min-w-[300px]">
              <AgentOrchestrator />
            </div>

            {/* Right Panel: Studio (New) */}
            <div className="flex-1 h-full min-w-[350px]">
              <StudioPanel />
            </div>
          </div>
        );
      case 'docs':
        return <DocUniverseScene />;
      case 'animal-farm':
        return <AnimalFarmView />;
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <h2 className="text-2xl font-mono text-white/20 uppercase tracking-[0.5em]">Section_Under_Construction</h2>
          </div>
        );
    }
  };

  return (
    <div className="antigravity-app">
      <GlassLayout>
        {renderView()}
      </GlassLayout>
    </div>
  );
}

export default App;
