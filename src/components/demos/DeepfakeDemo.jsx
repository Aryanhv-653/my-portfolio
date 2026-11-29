import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldAlert, 
  CheckCircle2, 
  Activity, 
  Scan, 
  FileText, 
  Volume2, 
  Play, 
  Pause, 
  RotateCcw,
  Sliders,
  AlertTriangle,
  Eye
} from 'lucide-react';

const SAMPLES = [
  {
    id: 'sample-1',
    title: 'Synthetic Face Swap (Deepfake Model Gen-4)',
    type: 'manipulated',
    confidence: 96.8,
    algorithm: 'Spatial-Frequency Fourier + Landmark Discrepancy',
    artifacts: ['Inconsistent corneal specular reflections', 'High-frequency boundary discontinuity', 'Micro-expression jitter'],
    fps: 30,
    audioSyncDiscrepancy: '124 ms lag'
  },
  {
    id: 'sample-2',
    title: 'Authentic Video Stream (Sony Cinema 4K)',
    type: 'authentic',
    confidence: 3.2,
    algorithm: 'Temporal Optical Flow & Biological Liveness',
    artifacts: ['Natural PPG pulse signal present', 'Continuous eyelid micro-saccades', 'Coherent depth geometry'],
    fps: 60,
    audioSyncDiscrepancy: '0 ms (Synchronized)'
  },
  {
    id: 'sample-3',
    title: 'Neural Voice Clone & Lip Re-Synthesis',
    type: 'manipulated',
    confidence: 91.4,
    algorithm: 'Mel-Spectrogram Neural Vocoder Artifacts',
    artifacts: ['Phase cancellation in 12-16kHz band', 'Phoneme-viseme timing misalignment', 'Unnatural vowel elongation'],
    fps: 24,
    audioSyncDiscrepancy: '88 ms phase shift'
  }
];

export default function DeepfakeDemo() {
  const [selectedSample, setSelectedSample] = useState(SAMPLES[0]);
  const [isScanning, setIsScanning] = useState(true);
  const [activeTab, setActiveTab] = useState('vision'); // 'vision' | 'fourier' | 'audio'
  const [sensitivity, setSensitivity] = useState(85);
  const canvasRef = useRef(null);

  // Canvas animation for face mesh & landmarks
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background subtle grid
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
      ctx.lineWidth = 1;
      const step = 20;
      for (let x = 0; x < canvas.width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw stylized facial geometry & landmarks
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const rx = 80;
      const ry = 105;

      // Face boundary ellipse
      ctx.strokeStyle = selectedSample.type === 'manipulated' ? 'rgba(239, 68, 68, 0.7)' : 'rgba(16, 185, 129, 0.7)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Facial wireframe mesh triangles
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
      ctx.lineWidth = 1;

      const landmarks = [
        // Eyes
        { x: cx - 35, y: cy - 20 },
        { x: cx - 15, y: cy - 22 },
        { x: cx + 15, y: cy - 22 },
        { x: cx + 35, y: cy - 20 },
        // Nose
        { x: cx, y: cy - 10 },
        { x: cx, y: cy + 10 },
        { x: cx - 12, y: cy + 15 },
        { x: cx + 12, y: cy + 15 },
        // Mouth
        { x: cx - 25, y: cy + 45 },
        { x: cx, y: cy + 40 },
        { x: cx + 25, y: cy + 45 },
        { x: cx, y: cy + 55 },
        // Chin & Cheeks
        { x: cx - 55, y: cy + 15 },
        { x: cx + 55, y: cy + 15 },
        { x: cx - 40, y: cy + 65 },
        { x: cx + 40, y: cy + 65 },
        { x: cx, y: cy + 85 }
      ];

      // Connect landmarks
      for (let i = 0; i < landmarks.length; i++) {
        for (let j = i + 1; j < landmarks.length; j++) {
          const dist = Math.hypot(landmarks[i].x - landmarks[j].x, landmarks[i].y - landmarks[j].y);
          if (dist < 45) {
            ctx.beginPath();
            ctx.moveTo(landmarks[i].x, landmarks[i].y);
            ctx.lineTo(landmarks[j].x, landmarks[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw landmark points
      landmarks.forEach((p, idx) => {
        ctx.fillStyle = idx % 2 === 0 ? '#00f0ff' : '#8b5cf6';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Animated scanning laser bar
      if (isScanning) {
        angle = (angle + 0.04) % (Math.PI * 2);
        const scanY = cy + Math.sin(angle) * (ry + 10);

        ctx.strokeStyle = selectedSample.type === 'manipulated' ? 'rgba(239, 68, 68, 0.9)' : 'rgba(0, 240, 255, 0.9)';
        ctx.shadowColor = selectedSample.type === 'manipulated' ? '#ef4444' : '#00f0ff';
        ctx.shadowBlur = 10;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - rx - 20, scanY);
        ctx.lineTo(cx + rx + 20, scanY);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      // If manipulated, draw bounding box around detected manipulation zone
      if (selectedSample.type === 'manipulated') {
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(cx - 45, cy - 35, 90, 95);
        ctx.fillStyle = '#ef4444';
        ctx.font = '9px monospace';
        ctx.fillText('ANOMALY_DETECTED [CONF: 96.8%]', cx - 45, cy - 40);
      } else {
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(cx - 50, cy - 40, 100, 130);
        ctx.fillStyle = '#10b981';
        ctx.font = '9px monospace';
        ctx.fillText('LIVENESS_VERIFIED [PASSED]', cx - 50, cy - 45);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [selectedSample, isScanning]);

  const handleSimulateScan = () => {
    setIsScanning(true);
  };

  return (
    <div className="w-full bg-[#09090f] text-white rounded-2xl border border-cyan-500/30 overflow-hidden font-sans">
      {/* Top Header Bar */}
      <div className="p-4 bg-white/[0.02] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            <Scan className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              DEEPFAKE FORENSICS TELEMETRY ENGINE v2.4
            </div>
            <div className="text-[10px] font-mono text-cyan-400/80">
              Neural Landmark Discrepancy &amp; Frequency Analysis
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsScanning(!isScanning)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-white/[0.04] hover:bg-white/10 border border-white/10 text-neutral-300"
          >
            {isScanning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isScanning ? 'Pause Telemetry' : 'Resume Telemetry'}</span>
          </button>
          <button
            onClick={handleSimulateScan}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-300 shadow-glow-cyan"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Re-Analyze</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 sm:p-6">
        {/* Left Column: Sample Switcher & Detection Gauges */}
        <div className="lg:col-span-4 flex flex-col space-y-4">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
            <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mb-2">
              Select Test Artifact / Ingestion Stream:
            </label>
            <div className="space-y-2">
              {SAMPLES.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => {
                    setSelectedSample(sample);
                    handleSimulateScan();
                  }}
                  className={`w-full text-left p-2.5 rounded-xl text-xs font-sans border transition-all ${
                    selectedSample.id === sample.id
                      ? 'bg-cyan-500/15 border-cyan-400/50 text-white shadow-glow-cyan'
                      : 'bg-white/[0.02] border-white/5 text-neutral-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold truncate pr-2">{sample.title}</span>
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.5 rounded uppercase ${
                        sample.type === 'manipulated'
                          ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {sample.type}
                    </span>
                  </div>
                  <div className="text-[10px] font-mono text-neutral-500">
                    Probability: {sample.confidence}% &bull; {sample.fps} FPS
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Primary Result Meter */}
          <div className={`p-4 rounded-xl border ${
            selectedSample.type === 'manipulated' 
              ? 'bg-red-500/10 border-red-500/40 text-red-200' 
              : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs uppercase tracking-wider font-bold flex items-center gap-1.5">
                {selectedSample.type === 'manipulated' ? (
                  <ShieldAlert className="w-4 h-4 text-red-400" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                )}
                {selectedSample.type === 'manipulated' ? 'SYNTHETIC MEDIA DETECTED' : 'AUTHENTIC LIVENESS CONFIRMED'}
              </span>
              <span className="font-mono text-lg font-extrabold">
                {selectedSample.confidence}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-black/40 overflow-hidden mb-2">
              <div
                className={`h-full transition-all duration-500 ${
                  selectedSample.type === 'manipulated' ? 'bg-red-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${selectedSample.confidence}%` }}
              />
            </div>
            <p className="text-[11px] leading-relaxed opacity-90 font-sans">
              {selectedSample.type === 'manipulated'
                ? 'High-probability neural deepfake generation detected. Landmark warping and high-frequency Fourier artifacts exceed safety thresholds.'
                : 'No synthetic artifacts found. Facial micro-expressions, continuous temporal optical flow, and natural ocular reflections verified.'}
            </p>
          </div>

          {/* Sensitivity Slider */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-2">
              <span className="flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" /> Model Threshold:
              </span>
              <span className="text-white font-bold">{sensitivity}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="99"
              value={sensitivity}
              onChange={(e) => setSensitivity(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-neutral-500 mt-1">
              <span>Standard (50%)</span>
              <span>Ultra-Strict (99%)</span>
            </div>
          </div>
        </div>

        {/* Center / Right Column: Live Visual Canvas & Spectrogram Telemetry */}
        <div className="lg:col-span-8 flex flex-col space-y-4">
          {/* Analysis View Tabs */}
          <div className="flex items-center gap-2 p-1 rounded-xl bg-white/[0.03] border border-white/5">
            <button
              onClick={() => setActiveTab('vision')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'vision'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" /> Facial Landmark Mesh
            </button>
            <button
              onClick={() => setActiveTab('fourier')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'fourier'
                  ? 'bg-violet-500/20 text-violet-300 border border-violet-400/40'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Activity className="w-3.5 h-3.5" /> Fourier Artifacts
            </button>
            <button
              onClick={() => setActiveTab('audio')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'audio'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" /> Voice Spectrogram
            </button>
          </div>

          {/* Interactive Screen Display */}
          <div className="relative aspect-video rounded-2xl bg-[#06060c] border border-white/10 overflow-hidden flex items-center justify-center p-2">
            {activeTab === 'vision' && (
              <canvas
                ref={canvasRef}
                width={520}
                height={280}
                className="w-full h-full object-contain"
              />
            )}

            {activeTab === 'fourier' && (
              <div className="w-full h-full p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-mono text-violet-400 border-b border-white/10 pb-2">
                  <span>2D FAST FOURIER TRANSFORM (2D-FFT) SPECTRUM</span>
                  <span>SAMPLING: 512x512 RES</span>
                </div>
                <div className="grid grid-cols-4 gap-2 h-40 items-end my-2">
                  {[65, 88, 92, 45, 78, 96, 84, 91, 55, 72, 94, 68].map((h, i) => (
                    <div key={i} className="flex flex-col items-center gap-1 h-full justify-end">
                      <div
                        className={`w-full rounded-t transition-all duration-500 ${
                          selectedSample.type === 'manipulated' && h > 80
                            ? 'bg-gradient-to-t from-red-600 to-amber-400 animate-pulse'
                            : 'bg-gradient-to-t from-violet-600 to-cyan-400'
                        }`}
                        style={{ height: `${h}%` }}
                      />
                      <span className="text-[9px] font-mono text-neutral-500">{(i + 1) * 2}kHz</span>
                    </div>
                  ))}
                </div>
                <div className="text-[11px] font-mono text-neutral-400 bg-white/[0.02] p-2 rounded-lg">
                  {selectedSample.type === 'manipulated'
                    ? '⚠️ Severe high-frequency energy spikes detected in 14-22kHz quadrant, characteristic of GAN/Diffusion spatial upsampling.'
                    : '✓ Natural Gaussian decay observed across all spatial frequency bands. Zero upsampling grid signatures.'}
                </div>
              </div>
            )}

            {activeTab === 'audio' && (
              <div className="w-full h-full p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-mono text-emerald-400 border-b border-white/10 pb-2">
                  <span>VOCODER SYNTHETIC AUDIO SPECTROGRAM TELEMETRY</span>
                  <span>AUDIO-VISUAL SYNC: {selectedSample.audioSyncDiscrepancy}</span>
                </div>
                <div className="flex items-center justify-center space-x-1.5 h-36">
                  {Array.from({ length: 28 }).map((_, i) => {
                    const barHeight = Math.sin(i * 0.4) * 40 + 50;
                    return (
                      <div
                        key={i}
                        className={`w-2.5 rounded-full transition-all duration-300 ${
                          selectedSample.type === 'manipulated' && (i === 12 || i === 18)
                            ? 'bg-red-400 animate-bounce'
                            : 'bg-gradient-to-t from-emerald-600 to-cyan-400'
                        }`}
                        style={{ height: `${barHeight}%` }}
                      />
                    );
                  })}
                </div>
                <div className="text-[11px] font-mono text-neutral-400 bg-white/[0.02] p-2 rounded-lg">
                  {selectedSample.type === 'manipulated'
                    ? '⚠️ Phase incoherence detected between formant frequencies F1 and F2. Lip phoneme timing deviates by >80ms.'
                    : '✓ Natural harmonic overtones and continuous human vocal breath pauses validated.'}
                </div>
              </div>
            )}
          </div>

          {/* Forensic Evidence Report */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-300 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-cyan-400" /> Forensic Telemetry Log
              </span>
              <span className="text-[10px] font-mono text-neutral-500">
                Algorithm: {selectedSample.algorithm}
              </span>
            </div>
            <ul className="space-y-1">
              {selectedSample.artifacts.map((art, idx) => (
                <li key={idx} className="flex items-center text-xs text-neutral-300 font-sans">
                  {selectedSample.type === 'manipulated' ? (
                    <AlertTriangle className="w-3 h-3 text-red-400 shrink-0 mr-2" />
                  ) : (
                    <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0 mr-2" />
                  )}
                  <span>{art}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
