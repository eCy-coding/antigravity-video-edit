import React, { useState } from 'react';
import { Brain, Code, Eye, Play, Pause, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

interface Agent {
  id: string;
  name: string;
  role: 'planner' | 'coder' | 'reviewer';
  status: 'idle' | 'thinking' | 'working' | 'waiting';
  currentThought?: string;
}

import { useProject } from '../../context/ProjectContext';

const AgentOrchestrator: React.FC = () => {
  const { code, setCode, setIsAgentWriting } = useProject();
  const [agents, setAgents] = useState<Agent[]>([
    { id: '1', name: 'Architect', role: 'planner', status: 'thinking', currentThought: 'Analyzing project structure...' },
    { id: '2', name: 'Builder', role: 'coder', status: 'idle', currentThought: 'Waiting for specifications.' },
    { id: '3', name: 'Auditor', role: 'reviewer', status: 'waiting', currentThought: 'Ready to verify changes.' },
  ]);

  const getIcon = (role: Agent['role']) => {
    switch (role) {
      case 'planner': return <Brain className="text-purple-400" />;
      case 'coder': return <Code className="text-cyan-400" />;
      case 'reviewer': return <Eye className="text-pink-400" />;
    }
  };

  const getStatusColor = (status: Agent['status']) => {
    switch (status) {
      case 'thinking': return 'text-yellow-400 animate-pulse';
      case 'working': return 'text-green-400';
      case 'waiting': return 'text-gray-400';
      case 'idle': return 'text-gray-600';
    }
  };
  
  const pulseVariant = {
      pulse: {
          scale: [1, 1.05, 1],
          opacity: [0.7, 1, 0.7],
          transition: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut" as const
          }
      }
  };

  const [logs, setLogs] = useState<{ id: string, role: string, message: string }[]>([
    { id: 'start', role: 'system', message: 'SSE Stream Ready on /api/agent/chat' }
  ]);

  const addLog = (role: string, message: string) => {
    setLogs(prev => [...prev, { id: Math.random().toString(), role, message }]);
  };

  const startSwarm = async (initialQuery: string) => {
    addLog('system', 'Initializing Swarm Sequence...');
    // 1. Planner Phase
    addLog('planner', 'Starting Architecture Analysis...');
    await runAgentPhase('planner', initialQuery);
    
    // 2. Coder Phase
    addLog('coder', 'Executing Builder Phase...');
    await runAgentPhase('coder', 'Based on the architect\'s plan, implement the optimized components.');
    
    // 3. Reviewer Phase
    addLog('reviewer', 'Initiating Quality Audit...');
    await runAgentPhase('reviewer', 'Audit the implemented code for compliance with Liquid Glass UI standards.');
    
    addLog('system', 'Swarm Sequence Complete.');
  };

  const runAgentPhase = (role: Agent['role'], query: string) => {
    return new Promise<void>((resolve) => {
      setAgents(prev => prev.map(a => 
        a.role === role ? { ...a, status: 'working', currentThought: '' } : { ...a, status: 'waiting' }
      ));

      const eventSource = new EventSource(`/api/agent/chat?message=${encodeURIComponent(query)}&role=${role}`);

      eventSource.onmessage = (event) => {
        if (event.data === '[DONE]') {
          eventSource.close();
          setAgents(prev => prev.map(a => 
            a.role === role ? { ...a, status: 'idle' } : a
          ));
          if (role === 'coder') setIsAgentWriting(false);
          resolve();
          return;
        }

        try {
          const parsed = JSON.parse(event.data);
          if (parsed.content) {
            setAgents(prev => prev.map(a => {
              if (a.role === role) {
                return { ...a, currentThought: (a.currentThought || '') + parsed.content };
              }
              return a;
            }));
            
            if (role === 'coder') {
                setIsAgentWriting(true);
                setCode(code + parsed.content);
            }
          }
        } catch (e) {
          console.error('SSE Error:', e);
        }
      };

      eventSource.onerror = (err) => {
        console.error('EventSource failed:', err);
        eventSource.close();
        setAgents(prev => prev.map(a => 
          a.role === role ? { ...a, status: 'idle', currentThought: 'Connection failed.' } : a
        ));
        if (role === 'coder') setIsAgentWriting(false);
        resolve(); // Continue anyway for now
      };
    });
  };

  return (
    <div className="flex flex-col gap-4 w-full h-full p-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-mono font-bold text-gradient">Agent Swarm</h2>
        <div className="flex gap-2">
            <button 
              onClick={() => startSwarm('Analyze the current system architecture and propose optimizations.')} 
              className="p-2 rounded-full glass-button hover:bg-white/10 text-green-400" 
              title="Start Swarm"
            >
              <Play size={16} />
            </button>
            <button className="p-2 rounded-full glass-button hover:bg-white/10 text-red-400"><Pause size={16} /></button>
            <button className="p-2 rounded-full glass-button hover:bg-white/10"><RefreshCw size={16} /></button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {agents.map((agent) => (
          <motion.div
            key={agent.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel p-4 rounded-xl flex items-center gap-4 border border-white/5 hover:border-white/20 transition-colors"
          >
            <div className="relative">
                <div className="p-3 bg-white/5 rounded-full border border-white/10">
                    {getIcon(agent.role)}
                </div>
                {agent.status === 'working' && (
                    <motion.div 
                        variants={pulseVariant}
                        animate="pulse"
                        className="absolute inset-0 rounded-full border border-cyan-500/50" 
                    />
                )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-bold text-sm">{agent.name}</h3>
                <span className={`text-xs font-mono uppercase ${getStatusColor(agent.status)}`}>
                  {agent.status}
                </span>
              </div>
              <p className="text-xs text-gray-400 font-mono break-words leading-relaxed">
                {agent.currentThought || "Waiting..."}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Activity Log Placeholder */}
      <div className="mt-4 flex-1 glass-panel rounded-xl p-4 overflow-hidden flex flex-col">
          <h3 className="text-xs font-mono text-gray-500 mb-2 uppercase tracking-wider">Swarm Activity</h3>
          <div className="flex-1 overflow-y-auto text-[10px] font-mono space-y-2 text-gray-300 scrollbar-hide">
              {logs.map(log => (
                <div key={log.id} className="flex gap-2">
                  <span className={log.role === 'planner' ? 'text-purple-400' : log.role === 'coder' ? 'text-cyan-400' : log.role === 'reviewer' ? 'text-pink-400' : 'text-gray-500'}>
                    [{log.role.toUpperCase()}]
                  </span> 
                  <span>{log.message}</span>
                </div>
              ))}
          </div>
      </div>
    </div>
  );
};

export default AgentOrchestrator;
