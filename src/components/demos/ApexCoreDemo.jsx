import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  Terminal, 
  Activity, 
  RefreshCw, 
  Trash2, 
  HardDrive 
} from 'lucide-react';

const INITIAL_PROCESSES = [
  { pid: 1042, name: 'apex_daemon_x86', state: 'RUNNING', cpu: 1.2, memory: 4.8, threads: 4 },
  { pid: 2190, name: 'vortex_render_pipeline', state: 'SLEEPING', cpu: 0.1, memory: 42.1, threads: 8 },
  { pid: 3418, name: 'neurosphere_agent_worker', state: 'RUNNING', cpu: 14.8, memory: 128.5, threads: 12 },
  { pid: 4892, name: 'deepfake_fft_inference', state: 'RUNNING', cpu: 22.4, memory: 256.0, threads: 16 },
  { pid: 5011, name: 'kcompactd0', state: 'KERNEL', cpu: 0.0, memory: 0.0, threads: 1 },
];

export default function ApexCoreDemo() {
  const [processes, setProcesses] = useState(INITIAL_PROCESSES);
  const [totalMem, setTotalMem] = useState({ used: 432, total: 1024, fragmentation: 8.4 });
  const [cpuLoad, setCpuLoad] = useState(38.4);
  const [heapBlocks, setHeapBlocks] = useState([
    { id: 1, size: '64KB', type: 'allocated', owner: 'apex_core' },
    { id: 2, size: '128KB', type: 'free', owner: 'free_list' },
    { id: 3, size: '256KB', type: 'allocated', owner: 'neurosphere' },
    { id: 4, size: '32KB', type: 'allocated', owner: 'c_runtime' },
    { id: 5, size: '512KB', type: 'allocated', owner: 'fft_buffer' },
    { id: 6, size: '64KB', type: 'free', owner: 'free_list' },
    { id: 7, size: '128KB', type: 'allocated', owner: 'posix_shm' },
    { id: 8, size: '256KB', type: 'free', owner: 'free_list' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuLoad(+(30 + Math.random() * 20).toFixed(1));
      setTotalMem((prev) => ({
        ...prev,
        used: Math.min(950, Math.max(350, prev.used + Math.floor(Math.random() * 20 - 10))),
        fragmentation: +(7.5 + Math.random() * 2).toFixed(1)
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleKillProcess = (pid) => {
    setProcesses((prev) => prev.filter((p) => p.pid !== pid));
  };

  const handleCompactMemory = () => {
    setHeapBlocks((prev) => [
      ...prev.filter((b) => b.type === 'allocated'),
      ...prev.filter((b) => b.type === 'free')
    ]);
    setTotalMem((prev) => ({ ...prev, fragmentation: 1.2 }));
  };

  return (
    <div className="w-full bg-[#08080c] text-white rounded-2xl border border-cyan-500/30 overflow-hidden font-sans">
      {/* Top Header */}
      <div className="p-4 bg-white/[0.02] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              APEX CORE // KERNEL &amp; VIRTUAL MEMORY MONITOR
            </div>
            <div className="text-[10px] font-mono text-cyan-400/80">
              Low-Overhead ISO C Telemetry Daemon &bull; POSIX Compatible
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center space-x-2 px-3 py-1 rounded-lg bg-white/[0.03] border border-white/5 font-mono text-xs">
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-neutral-400">CPU Load:</span>
            <span className="text-cyan-300 font-bold">{cpuLoad}%</span>
          </div>
          <button
            onClick={handleCompactMemory}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-300 transition-all shadow-glow-cyan"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Compact Heap</span>
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 sm:p-6">
        {/* Left: Memory Heap Visualization */}
        <div className="lg:col-span-6 flex flex-col space-y-4">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="flex items-center justify-between mb-3 text-xs font-mono text-neutral-400">
              <span className="flex items-center gap-1.5 uppercase tracking-wider">
                <HardDrive className="w-3.5 h-3.5 text-cyan-400" /> Virtual Memory Arena Breakdown
              </span>
              <span>{totalMem.used} MB / {totalMem.total} MB</span>
            </div>

            {/* Heap progress bar */}
            <div className="w-full h-3 rounded-full bg-black/60 border border-white/10 overflow-hidden flex mb-4">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
                style={{ width: `${(totalMem.used / totalMem.total) * 100}%` }}
              />
            </div>

            {/* Visual Heap Block Chunks */}
            <div className="text-[10px] font-mono text-neutral-400 uppercase mb-1.5">
              Arena Heap Fragmentation Map ({totalMem.fragmentation}%):
            </div>
            <div className="grid grid-cols-4 gap-2">
              {heapBlocks.map((b) => (
                <div
                  key={b.id}
                  className={`p-2 rounded-lg border text-center transition-all ${
                    b.type === 'allocated'
                      ? 'bg-cyan-500/15 border-cyan-400/40 text-cyan-200'
                      : 'bg-white/[0.02] border-dashed border-white/10 text-neutral-500'
                  }`}
                >
                  <div className="text-[11px] font-mono font-bold">{b.size}</div>
                  <div className="text-[9px] font-mono uppercase truncate">{b.owner}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs font-mono text-neutral-300">
            <div>
              <span className="text-neutral-500 block text-[10px] uppercase">Sampling Frequency</span>
              <span className="text-cyan-400 font-bold">100 µs (Microseconds)</span>
            </div>
            <div>
              <span className="text-neutral-500 block text-[10px] uppercase">Page Fault Rate</span>
              <span className="text-emerald-400 font-bold">0.02 / sec (Nominal)</span>
            </div>
            <div>
              <span className="text-neutral-500 block text-[10px] uppercase">Context Switches</span>
              <span className="text-violet-400 font-bold">1,420 / sec</span>
            </div>
          </div>
        </div>

        {/* Right: Live Process Table */}
        <div className="lg:col-span-6 flex flex-col space-y-4">
          <div className="p-4 rounded-xl bg-black/50 border border-white/10 flex-1">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3 text-xs font-mono text-neutral-400">
              <span className="flex items-center gap-1.5 uppercase text-white font-bold">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" /> Active Kernel Processes
              </span>
              <span>{processes.length} TASKS</span>
            </div>

            <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
              {processes.map((p) => (
                <div
                  key={p.pid}
                  className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 hover:border-cyan-400/30 flex items-center justify-between text-xs font-mono transition-all"
                >
                  <div className="flex items-center space-x-2.5 overflow-hidden">
                    <span className="text-cyan-400 font-bold">PID {p.pid}</span>
                    <span className="text-white truncate">{p.name}</span>
                  </div>

                  <div className="flex items-center space-x-3 shrink-0">
                    <span className="text-neutral-400">{p.cpu}% CPU</span>
                    <span className="text-neutral-400">{p.memory} MB</span>
                    <button
                      onClick={() => handleKillProcess(p.pid)}
                      title="Kill Process"
                      className="p-1 rounded hover:bg-red-500/20 text-neutral-400 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
