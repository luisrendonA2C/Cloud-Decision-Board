import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight, Activity } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';
import { agents } from '../data/agentDefinitions';
import { AgentWorkstation } from '../components/board-activation/AgentWorkstation';
import { ConsensusEngineCore } from '../components/board-activation/ConsensusEngineCore';
import { CommunicationFeed } from '../components/board-activation/CommunicationFeed';
import { ConnectionLines } from '../components/board-activation/ConnectionLines';
import type { AgentAnimationState, AgentId, FeedMessage } from '../types';

type AgentStates = Record<AgentId, AgentAnimationState>;

const TOTAL_DURATION = 12000; // 12 seconds

// Agent activation timeline (staggered)
const agentTimeline: { agentId: AgentId; start: number; analyzeEnd: number; shareEnd: number; completeEnd: number }[] = [
  { agentId: 'cloud-architect', start: 500, analyzeEnd: 3000, shareEnd: 3800, completeEnd: 4200 },
  { agentId: 'ai-specialist', start: 1200, analyzeEnd: 3800, shareEnd: 4600, completeEnd: 5000 },
  { agentId: 'automation', start: 2000, analyzeEnd: 4500, shareEnd: 5300, completeEnd: 5700 },
  { agentId: 'security', start: 2800, analyzeEnd: 5200, shareEnd: 6000, completeEnd: 6400 },
  { agentId: 'finops', start: 3500, analyzeEnd: 6000, shareEnd: 6800, completeEnd: 7200 },
  { agentId: 'delivery', start: 4200, analyzeEnd: 6800, shareEnd: 7600, completeEnd: 8000 },
];

export function BoardActivationScreen() {
  const { state, markComplete, goForward } = useNavigation();
  const [elapsed, setElapsed] = useState(0);
  const [agentStates, setAgentStates] = useState<AgentStates>({
    'cloud-architect': 'waiting',
    'ai-specialist': 'waiting',
    'automation': 'waiting',
    'security': 'waiting',
    'finops': 'waiting',
    'delivery': 'waiting',
  });
  const [feedMessages, setFeedMessages] = useState<FeedMessage[]>([]);
  const [consensusActive, setConsensusActive] = useState(false);
  const [consensusComplete, setConsensusComplete] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [activeConnections, setActiveConnections] = useState<Set<string>>(new Set());

  const messages = state.mockResults?.animationMessages ?? [];

  // Animation loop
  useEffect(() => {
    const startTime = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      const t = now - startTime;
      setElapsed(t);

      // Update agent states based on timeline
      const newStates: AgentStates = { ...agentStates };
      const newConnections = new Set<string>();

      agentTimeline.forEach(({ agentId, start, analyzeEnd, shareEnd, completeEnd }) => {
        if (t < start) {
          newStates[agentId] = 'waiting';
        } else if (t < analyzeEnd) {
          newStates[agentId] = 'analyzing';
          newConnections.add(agentId);
        } else if (t < shareEnd) {
          newStates[agentId] = 'sharing-insight';
          newConnections.add(agentId);
        } else if (t >= completeEnd) {
          newStates[agentId] = 'completed';
        }
      });

      setAgentStates(newStates);
      setActiveConnections(newConnections);

      // Feed messages by timestamp
      const visibleMessages = messages.filter(m => m.timestamp <= t);
      if (visibleMessages.length !== feedMessages.length) {
        setFeedMessages(visibleMessages);
      }

      // Consensus phase
      if (t >= 8500 && !consensusActive) {
        setConsensusActive(true);
      }
      if (t >= 10500 && !consensusComplete) {
        setConsensusComplete(true);
        markComplete('board-activation');
      }
      if (t >= 11000 && !showResults) {
        setShowResults(true);
      }

      if (t < TOTAL_DURATION) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleContinue = useCallback(() => {
    goForward();
  }, [goForward]);

  const progress = Math.min(elapsed / TOTAL_DURATION, 1);
  const allCompleted = Object.values(agentStates).every(s => s === 'completed');

  return (
    <div className="h-screen bg-bg-primary flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-6 py-3 bg-bg-secondary/50 border-b border-bg-tertiary/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Activity className="w-5 h-5 text-tech-cyan" />
          <h2 className="text-text-primary font-semibold">Multi-Agent Analysis Center</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-xs text-text-muted">
            {(elapsed / 1000).toFixed(1)}s
          </div>
          <div className="w-48 h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-cloud-blue to-tech-cyan rounded-full"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Agent Factory Canvas */}
        <div className="flex-1 relative p-6">
          {/* Connection Lines (SVG background layer) */}
          <ConnectionLines activeConnections={activeConnections} consensusActive={consensusActive} />

          {/* Agents in hexagonal layout */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-[700px] h-[500px]">
              {/* Top */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2">
                <AgentWorkstation agent={agents[0]} state={agentStates['cloud-architect']} />
              </div>
              {/* Top-right */}
              <div className="absolute top-[20%] right-[5%]">
                <AgentWorkstation agent={agents[1]} state={agentStates['ai-specialist']} />
              </div>
              {/* Bottom-right */}
              <div className="absolute bottom-[20%] right-[5%]">
                <AgentWorkstation agent={agents[2]} state={agentStates['automation']} />
              </div>
              {/* Bottom */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
                <AgentWorkstation agent={agents[3]} state={agentStates['security']} />
              </div>
              {/* Bottom-left */}
              <div className="absolute bottom-[20%] left-[5%]">
                <AgentWorkstation agent={agents[4]} state={agentStates['finops']} />
              </div>
              {/* Top-left */}
              <div className="absolute top-[20%] left-[5%]">
                <AgentWorkstation agent={agents[5]} state={agentStates['delivery']} />
              </div>

              {/* Central Consensus Engine */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <ConsensusEngineCore
                  active={consensusActive}
                  complete={consensusComplete}
                  allAgentsComplete={allCompleted}
                />
              </div>
            </div>
          </div>

          {/* Consensus Achieved Overlay */}
          <AnimatePresence>
            {showResults && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center z-20 bg-bg-primary/60 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ y: 20 }}
                  animate={{ y: 0 }}
                  className="bg-bg-secondary border border-success-green/30 rounded-2xl p-8 text-center shadow-2xl shadow-success-green/10"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                  >
                    <CheckCircle2 className="w-16 h-16 text-success-green mx-auto mb-4" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-text-primary mb-2">Consenso Alcanzado</h3>
                  <p className="text-text-secondary mb-6">Los 6 especialistas han completado su análisis</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleContinue}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-success-green hover:bg-success-green/90 text-white font-semibold rounded-xl shadow-lg shadow-success-green/20"
                  >
                    Ver resultados
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Communication Feed (right panel) */}
        <div className="w-80 border-l border-bg-tertiary/30 bg-bg-secondary/30">
          <CommunicationFeed messages={feedMessages} />
        </div>
      </div>
    </div>
  );
}
