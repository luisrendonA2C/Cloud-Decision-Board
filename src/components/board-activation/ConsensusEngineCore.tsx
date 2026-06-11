import { motion } from 'framer-motion';
import { Cpu, CheckCircle2 } from 'lucide-react';

interface Props {
  active: boolean;
  complete: boolean;
  allAgentsComplete: boolean;
}

export function ConsensusEngineCore({ active, complete, allAgentsComplete }: Props) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Outer rotating ring */}
      {active && !complete && (
        <motion.div
          className="absolute w-44 h-44 rounded-full border-2 border-dashed border-tech-cyan/40"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        />
      )}

      {/* Middle pulsing ring */}
      {(active || allAgentsComplete) && (
        <motion.div
          className={`absolute w-36 h-36 rounded-full border-2 ${complete ? 'border-success-green/40' : 'border-tech-cyan/30'}`}
          animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* Inner glow ring */}
      {active && (
        <motion.div
          className={`absolute w-28 h-28 rounded-full ${complete ? 'bg-success-green/10' : 'bg-tech-cyan/10'}`}
          animate={{ scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* Core element */}
      <motion.div
        className={`relative w-24 h-24 rounded-full flex flex-col items-center justify-center border-2 transition-all duration-700 ${
          complete
            ? 'bg-success-green/20 border-success-green/60 shadow-[0_0_40px_rgba(16,185,129,0.4)]'
            : active
              ? 'bg-tech-cyan/10 border-tech-cyan/60 shadow-[0_0_30px_rgba(6,182,212,0.4)]'
              : allAgentsComplete
                ? 'bg-bg-secondary border-tech-cyan/30'
                : 'bg-bg-secondary border-bg-tertiary/50'
        }`}
        animate={active && !complete ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 1.2, repeat: Infinity }}
      >
        {complete ? (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <CheckCircle2 className="w-8 h-8 text-success-green" />
          </motion.div>
        ) : (
          <Cpu className={`w-8 h-8 ${active ? 'text-tech-cyan' : 'text-text-muted'}`} />
        )}
        <span className={`text-[9px] font-bold mt-1 ${complete ? 'text-success-green' : active ? 'text-tech-cyan' : 'text-text-muted'}`}>
          {complete ? 'CONSENSO' : active ? 'PROCESANDO' : 'CONSENSUS'}
        </span>
      </motion.div>
    </div>
  );
}
