import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, 
  Wifi, 
  Square, 
  Circle, 
  Trash2, 
  MousePointer2 
} from 'lucide-react';

export default function HyperLinkDemo() {
  const [activeTool, setActiveTool] = useState('pencil'); // 'pencil' | 'rect' | 'circle'
  const [activeColor, setActiveColor] = useState('#00f0ff');
  const [shapes, setShapes] = useState([
    { id: 1, type: 'rect', x: 60, y: 50, w: 100, h: 60, color: '#8b5cf6', author: 'Aryan H V (You)' },
    { id: 2, type: 'circle', x: 260, y: 100, r: 40, color: '#00f0ff', author: 'Peer_Dev_Beta' },
  ]);
  const [peerCursor, setPeerCursor] = useState({ x: 240, y: 120, name: 'Peer_Dev_Beta' });
  const [roomUsers] = useState(['Aryan H V (Host)', 'Peer_Dev_Beta (Tokyo)', 'Agent-Worker-09']);
  const [crdtOps, setCrdtOps] = useState(148);
  const canvasRef = useRef(null);

  // Peer cursor motion simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setPeerCursor((prev) => ({
        ...prev,
        x: Math.max(80, Math.min(380, prev.x + Math.sin(Date.now() / 400) * 15)),
        y: Math.max(60, Math.min(220, prev.y + Math.cos(Date.now() / 500) * 12))
      }));
      setCrdtOps((prev) => prev + 1);
    }, 200);
    return () => clearInterval(timer);
  }, []);

  // Redraw canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Grid dots
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    for (let x = 15; x < canvas.width; x += 25) {
      for (let y = 15; y < canvas.height; y += 25) {
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }

    // Render shapes
    shapes.forEach((s) => {
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 2;
      ctx.fillStyle = s.color + '22'; // 15% opacity fill

      if (s.type === 'rect') {
        ctx.strokeRect(s.x, s.y, s.w, s.h);
        ctx.fillRect(s.x, s.y, s.w, s.h);
      } else if (s.type === 'circle') {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fill();
      }

      ctx.fillStyle = '#9ca3af';
      ctx.font = '9px monospace';
      ctx.fillText(s.author, s.x, s.y - 6);
    });
  }, [shapes]);

  const handleCanvasClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (activeTool === 'rect') {
      setShapes((prev) => [
        ...prev,
        { id: Date.now(), type: 'rect', x: x - 40, y: y - 25, w: 80, h: 50, color: activeColor, author: 'Aryan H V (You)' }
      ]);
    } else if (activeTool === 'circle') {
      setShapes((prev) => [
        ...prev,
        { id: Date.now(), type: 'circle', x, y, r: 30, color: activeColor, author: 'Aryan H V (You)' }
      ]);
    }
    setCrdtOps((prev) => prev + 2);
  };

  return (
    <div className="w-full bg-[#08080f] text-white rounded-2xl border border-blue-500/30 overflow-hidden font-sans">
      {/* Top Header */}
      <div className="p-4 bg-white/[0.02] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/30">
            <Wifi className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              HYPERLINK // REAL-TIME COLLABORATIVE CANVASES
            </div>
            <div className="text-[10px] font-mono text-blue-400/80">
              P2P WebRTC Data Channels &bull; CRDT Sync &bull; Multi-Cursor Presence
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 font-mono text-xs text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>P2P SYNCHRONIZED ({crdtOps} ops)</span>
          </div>
          <div className="flex items-center space-x-1 text-xs font-mono text-neutral-400">
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            <span>3 PEERS</span>
          </div>
        </div>
      </div>

      {/* Main Collab Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 sm:p-6">
        {/* Left Toolbar */}
        <div className="lg:col-span-3 flex flex-col space-y-3">
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
            <div className="text-[10px] font-mono uppercase text-neutral-400">
              Drawing Primitives:
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTool('rect')}
                className={`flex-1 p-2 rounded-lg text-xs font-mono flex items-center justify-center gap-1 border transition-all ${
                  activeTool === 'rect' ? 'bg-cyan-500/20 border-cyan-400 text-white' : 'bg-white/5 border-white/10 text-neutral-400'
                }`}
              >
                <Square className="w-3.5 h-3.5" /> Rect
              </button>
              <button
                onClick={() => setActiveTool('circle')}
                className={`flex-1 p-2 rounded-lg text-xs font-mono flex items-center justify-center gap-1 border transition-all ${
                  activeTool === 'circle' ? 'bg-cyan-500/20 border-cyan-400 text-white' : 'bg-white/5 border-white/10 text-neutral-400'
                }`}
              >
                <Circle className="w-3.5 h-3.5" /> Circle
              </button>
            </div>

            <div className="text-[10px] font-mono uppercase text-neutral-400">
              Vector Color:
            </div>
            <div className="flex gap-2">
              {['#00f0ff', '#8b5cf6', '#ec4899', '#10b981'].map((c) => (
                <button
                  key={c}
                  onClick={() => setActiveColor(c)}
                  className={`w-7 h-7 rounded-full border-2 transition-transform ${
                    activeColor === c ? 'scale-110 border-white' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>

            <button
              onClick={() => setShapes([])}
              className="w-full mt-2 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-mono text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear Canvas
            </button>
          </div>

          {/* Connected Room Peers */}
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-[10px] font-mono uppercase text-neutral-400 mb-2">
              Active Room Peers:
            </div>
            <div className="space-y-1.5 font-mono text-xs text-neutral-300">
              {roomUsers.map((u, i) => (
                <div key={i} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="truncate">{u}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Shared Canvas with Simulated Multiplayer Cursors */}
        <div className="lg:col-span-9 relative rounded-2xl bg-[#05050a] border border-white/10 overflow-hidden cursor-crosshair">
          <canvas
            ref={canvasRef}
            width={620}
            height={320}
            onClick={handleCanvasClick}
            className="w-full h-full object-contain block"
          />

          {/* Simulated Peer Cursor */}
          <div
            className="absolute pointer-events-none transition-all duration-300 flex items-start space-x-1"
            style={{ left: `${peerCursor.x}px`, top: `${peerCursor.y}px` }}
          >
            <MousePointer2 className="w-4 h-4 text-emerald-400 fill-emerald-400" />
            <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 whitespace-nowrap">
              {peerCursor.name}
            </span>
          </div>

          <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-neutral-400">
            Click on canvas to add shapes &bull; CRDT sync active
          </div>
        </div>
      </div>
    </div>
  );
}
