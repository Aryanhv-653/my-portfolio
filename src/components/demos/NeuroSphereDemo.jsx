import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Terminal, 
  Play, 
  Zap, 
  RefreshCw, 
  Workflow 
} from 'lucide-react';

const AGENTS = [
  { id: 'agent-planner', name: 'Strategic Planner', role: 'Decomposition & Task Graph DAG', status: 'idle', color: '#00f0ff' },
  { id: 'agent-retriever', name: 'Neural Vector Indexer', role: 'Hybrid RAG & Embedding Lookups', status: 'idle', color: '#8b5cf6' },
  { id: 'agent-critic', name: 'Formal Logic Auditor', role: 'Constraint & Hallucination Check', status: 'idle', color: '#ec4899' },
  { id: 'agent-coder', name: 'Synthesis Engine', role: 'Low-latency Code & Action Dispatch', status: 'idle', color: '#10b981' },
];

export default function NeuroSphereDemo() {
  const [prompt, setPrompt] = useState('Synthesize fault-tolerant distributed consensus with CRDT state synchronization.');
  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [tokenSpeed, setTokenSpeed] = useState(128.4);
  const [logs, setLogs] = useState([
    { id: 1, sender: 'System', text: 'NeuroSphere Mesh initialized. 4 autonomous agents listening on WebSockets.', type: 'info' }
  ]);
  const [agentStates, setAgentStates] = useState(AGENTS);

  const runPipeline = () => {
    if (isRunning) return;
    setIsRunning(true);
    setActiveStep(1);
    setLogs((prev) => [
      ...prev,
      { id: Date.now(), sender: 'User', text: prompt, type: 'user' },
      { id: Date.now() + 1, sender: 'Strategic Planner', text: 'Decomposing task into DAG: [Retrieval, Graph Construction, Verification, Synthesis]', type: 'agent' }
    ]);

    // Step through the agent graph
    setTimeout(() => {
      setActiveStep(2);
      setAgentStates((prev) => prev.map((a, i) => i === 1 ? { ...a, status: 'active' } : a));
      setLogs((prev) => [
        ...prev,
        { id: Date.now() + 2, sender: 'Neural Vector Indexer', text: 'Retrieved 8 context chunks from FAISS vector store. Cosine similarity score: 0.94.', type: 'agent' }
      ]);
    }, 1100);

    setTimeout(() => {
      setActiveStep(3);
      setAgentStates((prev) => prev.map((a, i) => i === 2 ? { ...a, status: 'active' } : a));
      setLogs((prev) => [
        ...prev,
        { id: Date.now() + 3, sender: 'Formal Logic Auditor', text: 'Verified consistency. Convergence invariants validated without cycles.', type: 'agent' }
      ]);
    }, 2200);

    setTimeout(() => {
      setActiveStep(4);
      setAgentStates((prev) => prev.map((a, i) => i === 3 ? { ...a, status: 'active' } : a));
      setLogs((prev) => [
        ...prev,
        { id: Date.now() + 4, sender: 'Synthesis Engine', text: 'Execution complete. Deployed State-Vector to node topology. Latency: 18.2ms.', type: 'success' }
      ]);
      setIsRunning(false);
      setTokenSpeed(+(140 + Math.random() * 20).toFixed(1));
    }, 3400);
  };

  useEffect(() => {
    // Dynamic token jitter
    const timer = setInterval(() => {
      if (isRunning) {
        setTokenSpeed(+(130 + Math.random() * 35).toFixed(1));
      }
    }, 300);
    return () => clearInterval(timer);
  }, [isRunning]);

  return (
    <div className="w-full bg-[#08080f] text-white rounded-2xl border border-violet-500/30 overflow-hidden font-sans">
      {/* Header */}
      <div className="p-4 bg-white/[0.02] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-violet-500/10 text-violet-400 border border-violet-500/30">
            <Brain className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              NEUROSPHERE AI // MULTI-AGENT REASONING CONSOLE
            </div>
            <div className="text-[10px] font-mono text-violet-400/80">
              Autonomous DAG Graph Orchestration &amp; Real-time Telemetry
            </div>
          </div>
        </div>

        {/* Live Gauges */}
        <div className="flex items-center gap-3">
          <div className="flex items-center space-x-2 px-3 py-1 rounded-lg bg-white/[0.03] border border-white/5 font-mono text-xs">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-neutral-400">Velocity:</span>
            <span className="text-cyan-300 font-bold">{tokenSpeed} tok/s</span>
          </div>
          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 font-mono text-xs text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>MESH: ONLINE</span>
          </div>
        </div>
      </div>

      {/* Main Multi-Agent Interactive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 sm:p-6">
        {/* Left Column: Visual Agent Graph */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="flex items-center justify-between mb-3 text-xs font-mono text-neutral-400">
              <span className="flex items-center gap-1.5 uppercase tracking-wider">
                <Workflow className="w-3.5 h-3.5 text-violet-400" /> Autonomous Agent Roster
              </span>
              <span>4 NODES</span>
            </div>

            <div className="space-y-2.5">
              {agentStates.map((agent, idx) => {
                const isCurrent = isRunning && activeStep === idx + 1;
                return (
                  <div
                    key={agent.id}
                    className={`p-3 rounded-xl border transition-all ${
                      isCurrent
                        ? 'bg-violet-500/20 border-violet-400 shadow-glow-violet'
                        : 'bg-white/[0.02] border-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full animate-pulse"
                          style={{ backgroundColor: agent.color }}
                        />
                        <span className="text-xs font-semibold text-white">{agent.name}</span>
                      </div>
                      <span className="text-[10px] font-mono uppercase text-neutral-400">
                        {isCurrent ? 'REASONING...' : 'STANDBY'}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-neutral-400">
                      {agent.role}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Prompt Dispatcher */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
            <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mb-2">
              Neural Objective Query:
            </label>
            <textarea
              rows={2}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl p-2.5 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-violet-400 transition-colors"
            />
            <button
              onClick={runPipeline}
              disabled={isRunning}
              className="w-full mt-2 flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-mono text-xs font-bold uppercase tracking-wider shadow-glow-violet transition-all disabled:opacity-50"
            >
              {isRunning ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Agent Graph Executing...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Dispatch Agent Reasoning Cycle</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Real-Time Stream Terminal */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          <div className="p-4 rounded-xl bg-black/60 border border-white/10 flex-1 flex flex-col min-h-[340px]">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3 text-xs font-mono text-neutral-400">
              <span className="flex items-center gap-2 text-cyan-300">
                <Terminal className="w-3.5 h-3.5" /> REASONING TELEMETRY TERMINAL
              </span>
              <span className="text-[10px] text-neutral-500">FORMAT: JSON-RPC STREAM</span>
            </div>

            {/* Scrollable logs */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 font-mono text-xs max-h-[300px]">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className={`p-2 rounded-lg border leading-relaxed ${
                    log.type === 'user'
                      ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200'
                      : log.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-white/[0.02] border-white/5 text-neutral-300'
                  }`}
                >
                  <div className="text-[10px] font-bold text-neutral-400 mb-0.5">
                    [{log.sender}]
                  </div>
                  <div>&gt; {log.text}</div>
                </div>
              ))}
            </div>

            {/* Bottom active status bar */}
            <div className="pt-3 border-t border-white/10 mt-3 flex items-center justify-between text-[10px] font-mono text-neutral-500">
              <span>STATUS: {isRunning ? 'PIPELINE ACTIVE' : 'IDLE // LISTENING'}</span>
              <span>MEMORY USAGE: 184 MB</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
