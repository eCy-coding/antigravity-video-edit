import { useRef, useState } from 'react';
import CameraMonitor, { type CameraMonitorRef } from './CameraMonitor';
import AudioVisualizer from './AudioVisualizer';
import { Settings, Image as ImageIcon, Video, Loader2 } from 'lucide-react';

const StudioErrorFallback: React.FC<{ message: string; icon: React.ReactNode }> = ({ message, icon }) => (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm rounded-xl border border-red-500/20 z-20">
        <div className="p-4 bg-red-500/10 rounded-full mb-3 border border-red-500/30 group-hover:scale-110 transition-transform">
            {icon}
        </div>
        <span className="font-mono text-[10px] text-red-400 uppercase tracking-widest">{message}</span>
    </div>
);

const StudioPanel: React.FC = () => {
    const cameraRef = useRef<CameraMonitorRef>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [lastAnalysis, setLastAnalysis] = useState<string | null>(null);
    const [hasCameraError, setHasCameraError] = useState(false);

    const handleCapture = async () => {
        const frame = cameraRef.current?.getFrame();
        if (frame) {
            setIsAnalyzing(true);
            try {
                const res = await fetch('/api/gemini/vision', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ image: frame, prompt: "Analyze this scene for a sci-fi movie production context." })
                });
                const data = await res.json();
                setLastAnalysis(data.analysis);
            } catch (e) {
                console.error("Vision Error", e);
                setHasCameraError(true);
            } finally {
                setIsAnalyzing(false);
            }
        } else {
            setHasCameraError(true);
        }
    };

    return (
        <div className="h-full w-full flex flex-col gap-4">
            {/* Header / Controls */}
            <div className="glass-panel p-2 rounded-lg flex justify-between items-center px-4">
                <h3 className="font-mono text-sm font-bold text-gradient">STUDIO DECK</h3>
                <div className="flex gap-2">
                     <button className="p-1.5 hover:bg-white/10 rounded-md transition-colors"><Settings size={14} className="text-gray-400"/></button>
                </div>
            </div>

            {/* Main Video Area */}
            <div className="flex-grow min-h-0 relative group">
                <CameraMonitor ref={cameraRef} />
                
                {hasCameraError && (
                    <div onClick={() => setHasCameraError(false)} className="cursor-pointer">
                        <StudioErrorFallback 
                            message="Signal Acquisition Failed // [RETRY]" 
                            icon={<Video className="text-red-500" size={32} />} 
                        />
                    </div>
                )}
                
                {/* Floating Tools on Video */}
                <div className="absolute right-4 top-16 flex flex-col gap-2">
                     <button 
                        onClick={handleCapture}
                        disabled={isAnalyzing}
                        className="glass-button p-3 rounded-full tooltip hover:bg-white/20 transition-all disabled:opacity-50" 
                        title="Capture Frame"
                     >
                         {isAnalyzing ? <Loader2 size={20} className="text-cyan-400 animate-spin"/> : <ImageIcon size={20} className="text-white" />}
                     </button>
                     <button className="glass-button p-3 rounded-full tooltip" title="Record Clip">
                         <Video size={20} className="text-red-400 animate-pulse" />
                     </button>
                </div>

                {/* Analysis Overlay */}
                {lastAnalysis && (
                    <div className="absolute bottom-4 left-4 right-16 bg-black/80 backdrop-blur-md border border-white/10 p-4 rounded-xl text-xs font-mono text-cyan-100 max-h-[150px] overflow-y-auto">
                        <div className="flex justify-between mb-2 text-gray-500">
                             <span>GEMINI_VISION_ANALYSIS</span>
                             <button onClick={() => setLastAnalysis(null)} className="hover:text-white">✕</button>
                        </div>
                        {lastAnalysis}
                    </div>
                )}
            </div>

            {/* Audio Section (Bottom Deck) */}
            <div className="h-[140px] w-full">
                <AudioVisualizer />
            </div>
        </div>
    );
};

export default StudioPanel;
