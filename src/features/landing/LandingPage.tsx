import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Code, Cpu, Layers } from 'lucide-react';
import FloatingLaptop from './FloatingLaptop';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-black text-white selection:bg-cyan-500/30 font-sans overflow-x-hidden">
        {/* Ambient Background */}
        <div className="fixed inset-0 pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-900/20 blur-[150px] rounded-full mix-blend-screen" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-cyan-900/20 blur-[150px] rounded-full mix-blend-screen" />
            <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-[80%] h-[80%] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]" />
        </div>

        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center backdrop-blur-sm">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-mono font-bold tracking-[0.2em] text-sm">ANTIGRAVITY</span>
            </div>
            <div className="flex gap-6 text-xs font-mono text-gray-400 uppercase tracking-widest">
                <a href="#features" className="hover:text-white transition-colors">Features</a>
                <a href="#studio" className="hover:text-white transition-colors">Studio</a>
                <a href="#agents" className="hover:text-white transition-colors">Intelligence</a>
            </div>
            <button onClick={() => navigate('/app')} className="glass-button px-6 py-2 rounded-full text-xs font-bold font-mono group flex items-center gap-2">
                LAUNCH OS
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
        </nav>

        {/* Hero Section */}
        <section className="relative h-screen flex flex-col items-center justify-center text-center px-4">
             <div className="absolute inset-0 z-0 flex items-center justify-center opacity-100">
                 <FloatingLaptop />
             </div>

             <div className="z-10 max-w-4xl pt-20">
                 <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex justify-center gap-4 mb-8"
                 >
                     <div className="glass-panel px-4 py-1 rounded-full text-[10px] font-mono text-cyan-400 border border-cyan-500/30 flex items-center gap-2">
                         <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"/>
                         PRODUCT HUNT #1 OF 2026
                     </div>
                     <div className="glass-panel px-4 py-1 rounded-full text-[10px] font-mono text-purple-400 border border-purple-500/30 flex items-center gap-2">
                         <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"/>
                         AWWWARDS: SITE OF THE DAY
                     </div>
                 </motion.div>

                 <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-7xl md:text-9xl font-bold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40"
                 >
                     CODE AT THE <br /> <span className="text-cyan-400 glow-text">SPEED OF THOUGHT</span>
                 </motion.h1>
                 
                 <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10 font-light"
                 >
                     The interface is gone. There is only intent. <br/>
                     Antigravity merges a 120B parameter neural swarm with a liquid-glass editor. <br/>
                     <span className="text-white font-medium">It builds while you breathe.</span>
                 </motion.p>
                 
                 <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                 >
                    <button onClick={() => navigate('/app')} className="bg-white text-black px-8 py-4 rounded-full font-bold tracking-wide hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                        ENTER THE VOID
                    </button>
                 </motion.div>
             </div>
        </section>

        {/* Feature Grid */}
        <section id="features" className="py-32 px-6 max-w-7xl mx-auto">
             <div className="flex justify-between items-end mb-16">
                 <div>
                    <h2 className="text-4xl font-bold mb-4">UNIVERSAL <span className="text-cyan-400">ARCHETYPES</span></h2>
                    <div className="flex items-center gap-4 text-xs font-mono text-gray-400">
                        <div className="flex items-center gap-2">
                             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                             <span>SYSTEM OPERATIONAL</span>
                        </div>
                        <div className="h-4 w-[1px] bg-white/10" />
                        <span>ACTIVE NODES: 8,492</span>
                        <div className="h-4 w-[1px] bg-white/10" />
                        <span>UPTIME: 99.999%</span>
                    </div>
                 </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-cyan-500/30 transition-colors group cursor-pointer">
                    <Code className="text-cyan-400 mb-6 group-hover:scale-110 transition-transform" size={40} />
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition-colors">Hyper-Editor</h3>
                    <p className="text-gray-400 leading-relaxed group-hover:text-white transition-colors">Monaco-based core driven by a 120B parameter coding agent. It types while you think.</p>
                </div>
                
                <div className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-purple-500/30 transition-colors group cursor-pointer">
                    <Cpu className="text-purple-400 mb-6 group-hover:scale-110 transition-transform" size={40} />
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-purple-400 transition-colors">Neural Swarm</h3>
                    <p className="text-gray-400 leading-relaxed group-hover:text-white transition-colors">Orchestrate multiple AI agents (Planner, Builder, Reviewer) via a real-time SSE stream.</p>
                </div>

                <div className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-pink-500/30 transition-colors group cursor-pointer">
                    <Layers className="text-pink-400 mb-6 group-hover:scale-110 transition-transform" size={40} />
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-pink-400 transition-colors">Studio Reality</h3>
                    <p className="text-gray-400 leading-relaxed group-hover:text-white transition-colors">Direct hardware integration with Fujifilm & Focusrite. Zero-latency monitoring.</p>
                </div>
            </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-white/10 text-center text-xs font-mono text-gray-600">
            <p>ANTIGRAVITY OS © 2026 // DESIGNED BY DEEPMIND // UNIVERSAL PERFECTION</p>
        </footer>
    </div>
  );
};

export default LandingPage;
