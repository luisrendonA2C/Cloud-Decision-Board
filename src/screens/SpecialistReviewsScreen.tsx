import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cloud, Brain, Cog, Shield, DollarSign, Rocket, ArrowRight, AlertTriangle, Flag, TrendingUp, Scale, CheckCircle2 } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';
import { agents } from '../data/agentDefinitions';
import type { AgentId, AgentReview } from '../types';
import type { LucideProps } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Cloud, Brain, Cog, Shield, DollarSign, Rocket,
};

const riskColors = { Low: 'text-success-green bg-success-green/10 border-success-green/30', Medium: 'text-warning-amber bg-warning-amber/10 border-warning-amber/30', High: 'text-risk-red bg-risk-red/10 border-risk-red/30' };
const priorityColors = { Low: 'text-text-muted', Medium: 'text-cloud-blue', High: 'text-warning-amber', Critical: 'text-risk-red' };

export function SpecialistReviewsScreen() {
  const { state, markComplete, goForward } = useNavigation();
  const [activeAgent, setActiveAgent] = useState<AgentId>('cloud-architect');
  const reviews = state.mockResults?.agentReviews ?? [];
  const tradeoffs = state.mockResults?.tradeoffs ?? [];

  useEffect(() => {
    markComplete('specialist-reviews');
  }, [markComplete]);

  const activeReview: AgentReview | undefined = reviews.find(r => r.agentId === activeAgent);

  return (
    <div className="min-h-screen bg-bg-primary p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Análisis por Especialista</h1>
          <p className="text-text-secondary">Revisa el análisis individual de cada agente virtual.</p>
        </motion.div>

        {/* Agent Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {agents.map((agent) => {
            const Icon = iconMap[agent.icon] || Cloud;
            const isActive = activeAgent === agent.id;
            return (
              <button
                key={agent.id}
                onClick={() => setActiveAgent(agent.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-cloud-blue/10 border-cloud-blue/40 text-cloud-blue'
                    : 'bg-bg-secondary border-bg-tertiary/50 text-text-secondary hover:border-cloud-blue/20'
                }`}
              >
                <Icon className="w-4 h-4" style={{ color: isActive ? agent.color : undefined }} />
                {agent.name}
              </button>
            );
          })}
        </div>

        {/* Review Card */}
        {activeReview && (
          <motion.div
            key={activeAgent}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-bg-secondary/60 border border-bg-tertiary/50 rounded-2xl p-6 md:p-8"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-bg-tertiary/30">
              <div className="flex items-center gap-3">
                {(() => { const Icon = iconMap[agents.find(a => a.id === activeAgent)?.icon || 'Cloud'] || Cloud; return <Icon className="w-6 h-6" style={{ color: agents.find(a => a.id === activeAgent)?.color }} />; })()}
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">{agents.find(a => a.id === activeAgent)?.name}</h3>
                  <p className="text-xs text-text-muted">{agents.find(a => a.id === activeAgent)?.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`text-xs px-3 py-1 rounded-full border ${riskColors[activeReview.risk]}`}>
                  Riesgo: {activeReview.risk}
                </span>
                <span className={`text-xs font-medium ${priorityColors[activeReview.priority]}`}>
                  <Flag className="w-3 h-3 inline mr-1" />
                  {activeReview.priority}
                </span>
              </div>
            </div>

            {/* Diagnosis */}
            <div className="mb-6">
              <h4 className="text-xs font-semibold text-tech-cyan uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" /> Diagnóstico
              </h4>
              <p className="text-text-secondary leading-relaxed">{activeReview.diagnosis}</p>
            </div>

            {/* Recommendation */}
            <div className="mb-6">
              <h4 className="text-xs font-semibold text-success-green uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" /> Recomendación
              </h4>
              <p className="text-text-secondary leading-relaxed">{activeReview.recommendation}</p>
            </div>

            {/* Confidence */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-text-muted">Confianza:</span>
              <div className="flex-1 max-w-48 h-2 bg-bg-tertiary rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-cloud-blue rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${activeReview.confidence}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </div>
              <span className="text-sm font-semibold text-cloud-blue">{activeReview.confidence}%</span>
            </div>
          </motion.div>
        )}

        {/* Continue */}
        <div className="mt-8 text-center">
          <button
            onClick={() => goForward()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-cloud-blue hover:bg-cloud-blue-light text-white font-semibold rounded-xl transition-colors duration-200"
          >
            Ver recomendación ejecutiva
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Trade-offs Section */}
        {tradeoffs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 pt-8 border-t border-bg-tertiary/30"
          >
            <h2 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <Scale className="w-5 h-5 text-warning-amber" /> Key Trade-offs Detected
            </h2>
            <p className="text-sm text-text-secondary mb-6">Los especialistas no siempre coinciden. Estas son las tensiones identificadas durante el análisis:</p>
            <div className="space-y-4">
              {tradeoffs.map((tradeoff) => {
                const agent1 = agents.find(a => a.id === tradeoff.perspective1.agentId);
                const agent2 = agents.find(a => a.id === tradeoff.perspective2.agentId);
                return (
                  <div key={tradeoff.id} className="bg-bg-secondary/40 border border-bg-tertiary/30 rounded-xl p-5">
                    <h4 className="text-sm font-semibold text-text-primary mb-3">{tradeoff.title}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                      <div className="bg-bg-primary/50 border border-bg-tertiary/20 rounded-lg p-3">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: agent1?.color }} />
                          <span className="text-[11px] font-bold" style={{ color: agent1?.color }}>{agent1?.name}</span>
                        </div>
                        <p className="text-xs text-text-secondary leading-relaxed">{tradeoff.perspective1.position}</p>
                      </div>
                      <div className="bg-bg-primary/50 border border-bg-tertiary/20 rounded-lg p-3">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: agent2?.color }} />
                          <span className="text-[11px] font-bold" style={{ color: agent2?.color }}>{agent2?.name}</span>
                        </div>
                        <p className="text-xs text-text-secondary leading-relaxed">{tradeoff.perspective2.position}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 bg-success-green/5 border border-success-green/20 rounded-lg p-3">
                      <CheckCircle2 className="w-3.5 h-3.5 text-success-green mt-0.5 shrink-0" />
                      <div>
                        <span className="text-[10px] font-semibold text-success-green uppercase">Resolución del Board</span>
                        <p className="text-xs text-text-secondary mt-0.5">{tradeoff.resolution}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
