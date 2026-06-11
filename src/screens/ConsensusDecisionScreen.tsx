import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, TrendingUp, Layers, AlertTriangle, Flag } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';
import { agents } from '../data/agentDefinitions';
import type { LucideProps } from 'lucide-react';

function ScoreGauge({ label, value, icon: Icon, color }: { label: string; value: number; icon: React.ComponentType<LucideProps>; color: string }) {
  const percentage = (value / 10) * 100;
  const circumference = 2 * Math.PI * 36;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill="none" stroke="#334155" strokeWidth="4" />
          <motion.circle
            cx="40" cy="40" r="36"
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Icon className="w-4 h-4 mb-0.5" style={{ color }} />
          <span className="text-xl font-bold text-text-primary">{value}</span>
        </div>
      </div>
      <span className="text-xs text-text-secondary mt-2 font-medium">{label}</span>
    </div>
  );
}

export function ConsensusDecisionScreen() {
  const { state, markComplete, goForward } = useNavigation();
  const consensus = state.mockResults?.consensus;

  if (!consensus) return null;

  const handleContinue = () => {
    markComplete('consensus-decision');
    goForward();
  };

  return (
    <div className="min-h-screen bg-bg-primary p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-success-green/10 border border-success-green/20 text-success-green text-sm font-medium mb-4">
            <CheckCircle2 className="w-4 h-4" />
            Board Consensus Achieved
          </div>
          <h1 className="text-3xl font-bold text-text-primary">Decisión del Comité</h1>
        </motion.div>

        {/* Recommendation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-bg-secondary/60 border border-bg-tertiary/50 rounded-2xl p-6 md:p-8 mb-8"
        >
          <h2 className="text-sm font-semibold text-tech-cyan uppercase tracking-wider mb-3">Recomendación Estratégica</h2>
          <p className="text-text-primary text-lg leading-relaxed">{consensus.recommendation}</p>
        </motion.div>

        {/* Scores */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8"
        >
          <ScoreGauge label="Impacto" value={consensus.scores.impact} icon={TrendingUp} color="#10B981" />
          <ScoreGauge label="Complejidad" value={consensus.scores.complexity} icon={Layers} color="#F59E0B" />
          <ScoreGauge label="Riesgo" value={consensus.scores.risk} icon={AlertTriangle} color="#EF4444" />
          <ScoreGauge label="Prioridad" value={consensus.scores.priority} icon={Flag} color="#3B82F6" />
        </motion.div>

        {/* Justification */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-bg-secondary/40 border border-bg-tertiary/30 rounded-xl p-6 mb-8"
        >
          <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3">Justificación del Consenso</h2>
          <p className="text-text-secondary leading-relaxed">{consensus.justification}</p>
        </motion.div>

        {/* Board Closure - Agent icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col items-center mb-8"
        >
          <p className="text-xs text-text-muted uppercase tracking-wider mb-4">Especialistas en Acuerdo</p>
          <div className="flex items-center gap-3">
            {agents.map((agent, i) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + i * 0.1 }}
                className="flex flex-col items-center gap-1"
              >
                <div
                  className="w-10 h-10 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: agent.color, backgroundColor: `${agent.color}15` }}
                >
                  <CheckCircle2 className="w-4 h-4" style={{ color: agent.color }} />
                </div>
                <span className="text-[9px] text-text-muted">{agent.name.split(' ')[0]}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Continue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center"
        >
          <button
            onClick={handleContinue}
            className="inline-flex items-center gap-2 px-6 py-3 bg-cloud-blue hover:bg-cloud-blue-light text-white font-semibold rounded-xl transition-colors duration-200"
          >
            Ver arquitectura propuesta
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
