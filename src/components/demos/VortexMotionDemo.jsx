import React, { useState, useEffect, useRef } from 'react';
import { 
  Film, 
  Play, 
  Pause, 
  RotateCcw, 
  Clock 
} from 'lucide-react';

const FILTERS = [
  { id: 'cyberpunk', name: 'Cyberpunk Neon', class: 'hue-rotate-90 contrast-125 saturate-150' },
  { id: 'noir', name: 'High-Contrast Noir', class: 'grayscale contrast-200' },
  { id: 'glitch', name: 'RGB Split / Glitch', class: 'invert-[0.1] contrast-150 saturate-200' },
  { id: 'cinematic', name: 'Teal & Orange Grade', class: 'sepia-[0.3] contrast-125 saturate-125' },
];

export default function VortexMotionDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(1.4);
  const [activeFilter, setActiveFilter] = useState(FILTERS[0]);
  const [duration] = useState(8.0);
  const [speed, setSpeed] = useState(1.0);
  const canvasRef = useRef(null);

  useEffect(() => {
    let animId;
    if (isPlaying) {
      animId = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            return 0;
          }
          return +(prev + 0.05 * speed).toFixed(2);
        });
      }, 50);
    }
    return () => clearInterval(animId);
  }, [isPlaying, duration, speed]);

  // Motion graphics canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let frameId;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Draw background grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 30) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }

      // Draw dynamic kinetic motion ring
      const radius = 60 + Math.sin(currentTime * 3) * 15;
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 15;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Second counter-rotating ring
      ctx.strokeStyle = '#8b5cf6';
      ctx.shadowColor = '#8b5cf6';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.7, currentTime, currentTime + Math.PI * 1.5);
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Kinetic typography overlay
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('VORTEX MOTION ENGINE', cx, cy - 5);

      ctx.font = '10px monospace';
      ctx.fillStyle = '#00f0ff';
      ctx.fillText(`TIMECODE: 00:00:0${currentTime.toFixed(2)} // 60 FPS`, cx, cy + 20);

      frameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(frameId);
  }, [currentTime]);

  return (
    <div className="w-full bg-[#08080c] text-white rounded-2xl border border-pink-500/30 overflow-hidden font-sans">
      {/* Top Header */}
      <div className="p-4 bg-white/[0.02] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/30">
            <Film className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              VORTEX MOTION STUDIO // GPU TIMELINE COMPOSITOR
            </div>
            <div className="text-[10px] font-mono text-pink-400/80">
              Kinetic Typography, Motion Graphics &amp; Premiere/After Effects Pipeline
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-pink-500/20 hover:bg-pink-500/30 border border-pink-400/40 text-pink-300 shadow-glow-dual transition-all"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? 'Pause' : 'Play Timeline'}</span>
          </button>
          <button
            onClick={() => setCurrentTime(0)}
            className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/10 text-neutral-400 hover:text-white border border-white/10"
            title="Rewind to start"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Studio Viewport */}
      <div className="p-4 sm:p-6 space-y-4">
        {/* Canvas Monitor with Applied Shader Filter */}
        <div className="relative aspect-video rounded-2xl bg-black border border-white/10 overflow-hidden flex items-center justify-center">
          <canvas
            ref={canvasRef}
            width={640}
            height={360}
            className={`w-full h-full object-contain transition-all duration-300 ${activeFilter.class}`}
          />
          {/* Active Preset Tag */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-mono bg-black/70 backdrop-blur-md border border-white/10 text-pink-300">
            COLOR PRESET: {activeFilter.name}
          </div>
        </div>

        {/* Filter Presets Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-neutral-400 uppercase mr-1">Shaders &amp; LUTs:</span>
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeFilter.id === f.id
                  ? 'bg-pink-500/20 border border-pink-400/50 text-white shadow-glow-dual'
                  : 'bg-white/[0.03] border border-white/5 text-neutral-400 hover:text-white'
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>

        {/* Multi-Track Timeline Scrubber */}
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-cyan-400" /> TIMELINE: {currentTime.toFixed(2)}s / {duration.toFixed(2)}s
            </span>
            <div className="flex items-center gap-2">
              <span>Speed:</span>
              {[0.5, 1.0, 2.0].map((s) => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                    speed === s ? 'bg-cyan-500 text-black font-bold' : 'bg-white/5 text-neutral-400'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Timeline Bar */}
          <input
            type="range"
            min="0"
            max={duration}
            step="0.01"
            value={currentTime}
            onChange={(e) => setCurrentTime(Number(e.target.value))}
            className="w-full accent-pink-500 cursor-pointer"
          />

          {/* Multi-Track Visual Representation */}
          <div className="space-y-1.5 font-mono text-[10px]">
            <div className="flex items-center gap-2">
              <span className="w-14 text-neutral-500">VIDEO 1:</span>
              <div className="flex-1 h-5 rounded bg-pink-500/20 border border-pink-500/30 flex items-center px-2 text-pink-300">
                [Ae] Kinetic_Typography_Intro.aep
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-14 text-neutral-500">VIDEO 2:</span>
              <div className="flex-1 h-5 rounded bg-cyan-500/20 border border-cyan-500/30 flex items-center px-2 text-cyan-300">
                [Pr] Hologram_CyberGrade_Scene.prproj
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-14 text-neutral-500">AUDIO 1:</span>
              <div className="flex-1 h-5 rounded bg-violet-500/20 border border-violet-500/30 flex items-center px-2 text-violet-300">
                Synthwave_SubBass_Stem_48kHz.wav
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
