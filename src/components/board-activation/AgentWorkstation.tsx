import { motion } from 'framer-motion';
import { Cloud, Brain, Cog, Shield, DollarSign, Rocket, CheckCircle2 } from 'lucide-react';
import type { AgentDefinition, AgentAnimationState } from '../../types';
import type { LucideProps } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Cloud, Brain, Cog, Shield, DollarSign, Rocket,
};

interface Props {
  agent: AgentDefinition;
  state: AgentAnimationState;
}

export function AgentWorkstation({ agent, state }: Props) {
  const Icon = iconMap[agent.icon] || Cloud;

  const stateStyles: Record<AgentAnimationState, string> = {
    'waiting': 'border-bg-tertiary/50 opacity-50',
    'analyzing': 'border-tech-cyan/60 shadow-[0_0_20px_rgba(6,182,212,0.3)]',
    'sharing-insight': `shadow-[0_0_30px_rgba(6,182,212,0.5)]`,
    'completed': 'border-success-green/60 shadow-[0_0_15px_rgba(16,185,129,0.3)]',
  };

  const stateLabels: Record<AgentAnimationState, string> = {
    'waiting': 'En espera',
    'analyzing': 'Analizando...',
    'sharing-insight': 'Compartiendo',
    'completed': 'Completado',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className={`relative w-36 p-3 rounded-xl bg-bg-secondary border-2 transition-all duration-500 ${stateStyles[state]}`}
      style={{ borderColor: state === 'sharing-insight' ? agent.color : undefined }}
    >
      {/* Pulsing ring for analyzing state */}
      {state === 'analyzing' && (
        <motion.div
          className="absolute inset-0 rounded-xl border-2 border-tech-cyan/40"
          animate={{ scale: [1, 1.05, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* Icon + Name */}
      <div className="flex items-center gap-2 mb-2">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${agent.color}20` }}
        >
          <Icon className="w-4 h-4" style={{ color: agent.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-text-primary truncate">{agent.name}</p>
          <p className="text-[10px] text-text-muted truncate">{agent.role}</p>
        </div>
      </div>

      {/* Status */}
      <div className="flex items-center gap-1.5">
        {state === 'completed' ? (
          <CheckCircle2 className="w-3 h-3 text-success-green" />
        ) : state === 'analyzing' ? (
          <motion.div
            className="w-3 h-3 rounded-full bg-tech-cyan"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        ) : state === 'sharing-insight' ? (
          <motion.div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: agent.color }}
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
        ) : (
          <div className="w-3 h-3 rounded-full bg-bg-tertiary" />
        )}
        <span className={`text-[10px] font-medium ${
          state === 'completed' ? 'text-success-green' :
          state === 'analyzing' ? 'text-tech-cyan' :
          state === 'sharing-insight' ? 'text-text-primary' :
          'text-text-muted'
        }`}>
          {stateLabels[state]}
        </span>
      </div>

      {/* Progress bar for analyzing */}
      {state === 'analyzing' && (
        <motion.div className="mt-2 h-0.5 bg-bg-tertiary rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-tech-cyan rounded-full"
            animate={{ width: ['0%', '100%'] }}
            transition={{ duration: 2.5, ease: 'easeInOut' }}
          />
        </motion.div>
      )}
    </motion.div>
  );
}
