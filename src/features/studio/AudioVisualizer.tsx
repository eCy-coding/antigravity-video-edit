import React, { useEffect, useRef, useState } from 'react';
import { Activity, Volume2 } from 'lucide-react';

const AudioVisualizer: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [gainNode, setGainNode] = useState<GainNode | null>(null);
    const [phantomPower, setPhantomPower] = useState(true);
    const [gainValue, setGainValue] = useState(0.6);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const animationRef = useRef<number | null>(null);
    
    
    const stopAudio = () => {
        if (stream) stream.getTracks().forEach(t => t.stop());
        if (audioContext) audioContext.close();
        if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };

    const draw = () => {
        if (!canvasRef.current || !analyserRef.current) return;
        
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        
        const w = canvas.width;
        const h = canvas.height;
        
        const render = () => {
            animationRef.current = requestAnimationFrame(render);
            analyserRef.current!.getByteFrequencyData(dataArray);

            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = 'rgba(5, 5, 10, 0.2)'; // Trail effect
            ctx.fillRect(0, 0, w, h);

            const barWidth = (w / bufferLength) * 2.5;
            let barHeight;
            let x = 0;

            for (let i = 0; i < bufferLength; i++) {
                barHeight = dataArray[i] / 2; // Scale down

                // Dynamic Gradient
                const gradient = ctx.createLinearGradient(0, h, 0, h - barHeight);
                gradient.addColorStop(0, '#00f3ff'); // Cyan
                gradient.addColorStop(0.5, '#bd00ff'); // Purple
                gradient.addColorStop(1, '#ff0055'); // Pink

                ctx.fillStyle = gradient;
                
                // Rounded tops
                ctx.beginPath();
                ctx.roundRect(x, h - barHeight, barWidth, barHeight, 2);
                ctx.fill();

                x += barWidth + 1;
            }
        };
        render();
    };

    const initAudio = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ 
                audio: {
                    echoCancellation: false,
                    noiseSuppression: false,
                    autoGainControl: false, // Vital for Focusrite
                    sampleRate: 48000,
                    channelCount: 2
                } 
            });
            setStream(stream);

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const context = new (window.AudioContext || (window as any).webkitAudioContext)();
            setAudioContext(context);
            
            const source = context.createMediaStreamSource(stream);
            const gain = context.createGain(); // Create Gain Node
            const analyser = context.createAnalyser();
            
            gain.gain.value = gainValue;
            analyser.fftSize = 256;
            
            source.connect(gain);
            gain.connect(analyser); // Chain: Source -> Gain -> Analyser
            
            setGainNode(gain);
            analyserRef.current = analyser;
            
            draw();
        } catch (err) {
            console.error("Error accessing microphone", err);
        }
    };
    
    // Update gain when UI changes
    useEffect(() => {
        if (gainNode && audioContext) {
             const targetGain = phantomPower ? gainValue * 1.5 : gainValue;
             gainNode.gain.setTargetAtTime(targetGain, audioContext.currentTime, 0.1);
        }
    }, [gainValue, phantomPower, gainNode, audioContext]);

    // Start audio on mount
    useEffect(() => {
        initAudio();
        return () => stopAudio();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="relative w-full h-full glass-panel rounded-xl p-4 flex flex-col justify-between">
            <div className="flex justify-between items-center text-xs font-mono text-white/50 mb-2">
                <div className="flex items-center gap-2">
                    <Activity className="text-purple-400" size={14} />
                    <span>Focusrite Input 1</span>
                </div>
                 <Volume2 size={14} />
            </div>
            
            {/* Hardware Simulation Controls */}
            <div className="flex items-center justify-between mb-2 px-1">
                <button 
                    onClick={() => setPhantomPower(!phantomPower)}
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${phantomPower ? 'bg-red-500/20 border-red-500 text-red-500 shadow-[0_0_10px_rgba(239,68,68,0.4)]' : 'border-white/10 text-gray-500'}`}
                    title="+48V Phantom Power"
                >
                    <span className="text-[10px] font-bold">48V</span>
                </button>
                
                <div className="flex-1 mx-3 flex items-center gap-2">
                    <input 
                        type="range" 
                        min="0" 
                        max="2" 
                        step="0.01" 
                        value={gainValue}
                        onChange={(e) => setGainValue(parseFloat(e.target.value))}
                        className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500"
                    />
                    <button 
                        onClick={() => {/* Mock Air Mode Toggle - In real implementation connects BiquadFilterNode */}}
                        className="text-[10px] font-mono border border-cyan-500/30 px-2 py-1 rounded text-cyan-400 hover:bg-cyan-500/10"
                        title="Simulate ISA Preamp Air"
                    >
                        AIR
                    </button>
                </div>
                
                 <span className="text-[10px] font-mono text-cyan-400 w-8 text-right">
                    {(gainValue * 100).toFixed(0)}%
                 </span>
            </div>

            <div className="flex-1 relative w-full h-full min-h-[60px]">
                <canvas 
                    ref={canvasRef} 
                    width={300} 
                    height={100} 
                    className="w-full h-full"
                />
            </div>
            
            <div className="flex justify-between items-center mt-2">
                 <div className="flex flex-col">
                     <div className="text-[10px] font-mono text-gray-400">
                         LATENCY: <span className="text-cyan-400">{audioContext ? (audioContext.baseLatency * 1000).toFixed(1) : 0}ms</span>
                     </div>
                     <div className="text-[10px] font-mono text-gray-500">
                        SR: {audioContext?.sampleRate || 48000}Hz
                     </div>
                 </div>
                 <div className="flex gap-1">
                     <span className="w-1 h-3 bg-green-500 rounded-sm"></span>
                     <span className="w-1 h-3 bg-green-500 rounded-sm"></span>
                     <span className="w-1 h-3 bg-green-500 rounded-sm"></span>
                     <span className="w-1 h-3 bg-yellow-500 rounded-sm"></span>
                     <span className="w-1 h-3 bg-gray-700 rounded-sm"></span>
                 </div>
            </div>
        </div>
    );
};

export default AudioVisualizer;
