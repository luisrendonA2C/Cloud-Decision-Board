import { motion } from 'framer-motion';

interface Props {
  activeConnections: Set<string>;
  consensusActive: boolean;
}

// Agent positions (center-relative percentages of the 700x500 container)
const agentPositions: Record<string, { x: number; y: number }> = {
  'cloud-architect': { x: 350, y: 40 },
  'ai-specialist': { x: 600, y: 130 },
  'automation': { x: 600, y: 340 },
  'security': { x: 350, y: 440 },
  'finops': { x: 100, y: 340 },
  'delivery': { x: 100, y: 130 },
};

const center = { x: 350, y: 250 };

export function ConnectionLines({ activeConnections, consensusActive }: Props) {
  const agentIds = Object.keys(agentPositions);

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ left: 'calc(50% - 350px)', top: 'calc(50% - 250px)', width: 700, height: 500 }}>
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Lines from each agent to center */}
      {agentIds.map((agentId) => {
        const pos = agentPositions[agentId];
        const isActive = activeConnections.has(agentId) || consensusActive;

        return (
          <g key={agentId}>
            {/* Base line */}
            <line
              x1={pos.x}
              y1={pos.y}
              x2={center.x}
              y2={center.y}
              stroke={isActive ? '#06B6D4' : '#334155'}
              strokeWidth={isActive ? 1.5 : 0.5}
              strokeDasharray={isActive ? 'none' : '4 4'}
              opacity={isActive ? 0.6 : 0.3}
              filter={isActive ? 'url(#glow)' : undefined}
            />

            {/* Animated packet moving along line */}
            {isActive && (
              <motion.circle
                r={3}
                fill="#22D3EE"
                filter="url(#glow)"
                animate={{
                  cx: [pos.x, center.x],
                  cy: [pos.y, center.y],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            )}
          </g>
        );
      })}

      {/* Inter-agent connections (selective pairs) */}
      {activeConnections.size > 1 && (
        <>
          {[
            ['cloud-architect', 'ai-specialist'],
            ['ai-specialist', 'automation'],
            ['security', 'finops'],
            ['delivery', 'cloud-architect'],
          ].map(([from, to]) => {
            if (!activeConnections.has(from) || !activeConnections.has(to)) return null;
            const fromPos = agentPositions[from];
            const toPos = agentPositions[to];
            return (
              <motion.line
                key={`${from}-${to}`}
                x1={fromPos.x}
                y1={fromPos.y}
                x2={toPos.x}
                y2={toPos.y}
                stroke="#8B5CF6"
                strokeWidth={1}
                opacity={0.3}
                strokeDasharray="2 6"
                animate={{ strokeDashoffset: [0, -24] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              />
            );
          })}
        </>
      )}
    </svg>
  );
}
