import { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import { Camera, RefreshCw, AlertCircle } from 'lucide-react';

export interface CameraMonitorRef {
    getFrame: () => string | null;
}

const CameraMonitor = forwardRef<CameraMonitorRef>((_, ref) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('');
  const [lut, setLut] = useState<'standard' | 'log' | 'cinema' | 'cyber' | 'eterna'>('cinema');

  useImperativeHandle(ref, () => ({
      getFrame: () => {
          if (videoRef.current) {
              const canvas = document.createElement('canvas');
              canvas.width = videoRef.current.videoWidth;
              canvas.height = videoRef.current.videoHeight;
              const ctx = canvas.getContext('2d');
              if (ctx) {
                  ctx.drawImage(videoRef.current, 0, 0);
                  return canvas.toDataURL('image/jpeg');
              }
          }
          return null;
      }
  }));

  const getFilter = () => {
      switch (lut) {
          case 'log': return 'contrast(0.8) brightness(1.2) sepia(0.2)';
          case 'cinema': return 'contrast(1.1) saturate(1.2) brightness(0.9)';
          case 'eterna': return 'contrast(0.9) saturate(0.8) sepia(0.1) brightness(1.05)'; // Soft, cinematic bleach bypass look
          case 'cyber': return 'contrast(1.2) hue-rotate(180deg) saturate(1.5)';
          default: return 'none';
      }
  };

  const stopStream = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const getDevices = async () => {
    try {
      const allDevices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = allDevices.filter(d => d.kind === 'videoinput');
      setDevices(videoDevices);
      
      const fuji = videoDevices.find(d => d.label.toLowerCase().includes('fujifilm'));
      if (fuji) setSelectedDeviceId(fuji.deviceId);
      else if (videoDevices.length > 0) setSelectedDeviceId(videoDevices[0].deviceId);
      
    } catch (err) {
      console.error("Error enumerating devices", err);
      setError("Could not list video devices.");
    }
  };

  const startStream = async () => {
    stopStream();
    setError(null);
    try {
      const constraints = {
        video: selectedDeviceId ? { 
            deviceId: { exact: selectedDeviceId }, 
            width: { ideal: 3840 }, 
            height: { ideal: 2160 },
            frameRate: { ideal: 60 } 
        } : true
      };
      
      const newStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
    } catch (err) {
      console.error("Error accessing camera", err);
      setError("Signal Lost. Check connection.");
    }
  };

  useEffect(() => {
    getDevices();
    return () => stopStream();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (selectedDeviceId) {
      startStream();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDeviceId]);

  return (
    <div className="relative w-full h-full bg-black rounded-xl overflow-hidden glass-panel flex flex-col group">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-3 z-10 bg-gradient-to-b from-black/80 to-transparent flex justify-between items-center transition-opacity opacity-0 group-hover:opacity-100 duration-300">
        <div className="flex items-center gap-2">
          <Camera className="text-cyan-400" size={18} />
          <span className="font-mono text-xs text-white/80 uppercase tracking-widest">
             Video Feed {stream ? '● MAPPED' : '○ OFFLINE'}
          </span>
        </div>
        <div className="flex gap-2">
            <select 
              className="bg-black/50 border border-white/20 rounded px-2 py-1 text-xs font-mono text-white outline-none focus:border-cyan-400"
              value={lut}
              onChange={(e) => setLut(e.target.value as any)}
            >
              <option value="standard">REC.709</option>
              <option value="log">F-LOG2 EMUL</option>
              <option value="cinema">CINEMA VIEW</option>
              <option value="eterna">ETERNA / BLEACH</option>
              <option value="cyber">CYBER OPTIC</option>
            </select>
            <select 
              className="bg-black/50 border border-white/20 rounded px-2 py-1 text-xs font-mono text-white outline-none focus:border-cyan-400"
              value={selectedDeviceId}
              onChange={(e) => setSelectedDeviceId(e.target.value)}
            >
              {devices.map(device => (
                <option key={device.deviceId} value={device.deviceId}>
                  {device.label || `Camera ${device.deviceId.slice(0, 5)}...`}
                </option>
              ))}
            </select>
        </div>
      </div>

      {/* Main View */}
      <div className="flex-1 relative flex items-center justify-center bg-[#05050a]">
        {error ? (
           <div className="flex flex-col items-center gap-2 text-red-400 animate-pulse">
             <AlertCircle size={48} />
             <span className="font-mono text-sm">{error}</span>
             <button onClick={getDevices} className="mt-4 glass-button px-4 py-2 rounded-full text-xs flex items-center gap-2">
               <RefreshCw size={12} /> Retry Connection
             </button>
           </div>
        ) : (
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="w-full h-full object-cover transition-all duration-500"
            style={{ filter: stream ? getFilter() : 'grayscale(100%)' }}
          />
        )}
        
        {/* Overlays */}
        <div className="absolute bottom-4 left-4 flex gap-4 text-xs font-mono text-white/50">
           <span>ISO: AUTO</span>
           <span>LUT: {lut.toUpperCase()}</span>
           <span>FPS: 60</span>
        </div>
        
        {/* REC Indicator */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
             <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_red]" />
             <span className="text-red-500 font-bold font-mono text-xs">REC</span>
        </div>
      </div>
      
       {/* Scanlines Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-10" 
           style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 1px, #00f3ff 2px, transparent 3px)' }} 
      />
    </div>
  );
});

export default CameraMonitor;
