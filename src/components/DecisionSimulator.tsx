import { motion } from 'framer-motion';
import { SlidersHorizontal, Zap, Shield, DollarSign, Rocket, Layers } from 'lucide-react';
import type { LucideProps } from 'lucide-react';

export type BudgetPriority = 'low-cost' | 'balanced' | 'premium';
export type MainPriority = 'speed' | 'security' | 'cost' | 'scalability' | 'innovation';
export type RiskTolerance = 'low' | 'medium' | 'high';
export type TimeToMarket = '4-weeks' | '8-weeks' | '12-weeks';
export type CloudMaturity = 'beginner' | 'intermediate' | 'advanced';

export interface SimulatorState {
  budget: BudgetPriority;
  priority: MainPriority;
  risk: RiskTolerance;
  time: TimeToMarket;
  maturity: CloudMaturity;
}

interface Props {
  value: SimulatorState;
  onChange: (state: SimulatorState) => void;
}

function SegmentedControl<T extends string>({
  label,
  icon: Icon,
  options,
  value,
  onChange,
}: {
  label: string;
  icon: React.ComponentType<LucideProps>;
  options: { value: T; label: string; color?: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="min-w-0">
      <div className="flex items-center gap-1.5 mb-2">
        <Icon className="w-3.5 h-3.5 text-tech-cyan shrink-0" />
        <span className="text-[10px] font-semibold text-text-muted uppercase tracking-wider whitespace-nowrap">{label}</span>
      </div>
      <div className="flex gap-0.5 bg-bg-primary/60 p-0.5 rounded-lg">
        {options.map((opt) => {
          const isActive = value === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => onChange(opt.value)}
              className={`flex-1 px-1.5 py-2 rounded-md text-[9px] font-semibold transition-all duration-200 whitespace-nowrap text-center min-w-0 ${
                isActive
                  ? 'bg-tech-cyan/20 text-tech-cyan shadow-sm'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function DecisionSimulator({ value, onChange }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-bg-secondary/80 to-bg-secondary/40 border border-tech-cyan/20 rounded-2xl p-5 mb-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg bg-tech-cyan/10 flex items-center justify-center">
          <SlidersHorizontal className="w-4 h-4 text-tech-cyan" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-text-primary">Decision Simulator</h3>
          <p className="text-[10px] text-text-muted">Ajusta prioridades y observa cómo cambia la recomendación</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <SegmentedControl
          label="Budget"
          icon={DollarSign}
          options={[
            { value: 'low-cost' as BudgetPriority, label: 'Low' },
            { value: 'balanced' as BudgetPriority, label: 'Mid' },
            { value: 'premium' as BudgetPriority, label: 'High' },
          ]}
          value={value.budget}
          onChange={(v) => onChange({ ...value, budget: v })}
        />

        <SegmentedControl
          label="Prioridad"
          icon={Zap}
          options={[
            { value: 'speed' as MainPriority, label: 'Speed' },
            { value: 'security' as MainPriority, label: 'Sec.' },
            { value: 'cost' as MainPriority, label: 'Cost' },
            { value: 'scalability' as MainPriority, label: 'Scale' },
            { value: 'innovation' as MainPriority, label: 'Innov' },
          ]}
          value={value.priority}
          onChange={(v) => onChange({ ...value, priority: v })}
        />

        <SegmentedControl
          label="Riesgo"
          icon={Shield}
          options={[
            { value: 'low' as RiskTolerance, label: 'Low' },
            { value: 'medium' as RiskTolerance, label: 'Med' },
            { value: 'high' as RiskTolerance, label: 'High' },
          ]}
          value={value.risk}
          onChange={(v) => onChange({ ...value, risk: v })}
        />

        <SegmentedControl
          label="Time-to-Market"
          icon={Rocket}
          options={[
            { value: '4-weeks' as TimeToMarket, label: '4s' },
            { value: '8-weeks' as TimeToMarket, label: '8s' },
            { value: '12-weeks' as TimeToMarket, label: '12+s' },
          ]}
          value={value.time}
          onChange={(v) => onChange({ ...value, time: v })}
        />

        <SegmentedControl
          label="Cloud Maturity"
          icon={Layers}
          options={[
            { value: 'beginner' as CloudMaturity, label: 'Low' },
            { value: 'intermediate' as CloudMaturity, label: 'Mid' },
            { value: 'advanced' as CloudMaturity, label: 'Adv' },
          ]}
          value={value.maturity}
          onChange={(v) => onChange({ ...value, maturity: v })}
        />
      </div>
    </motion.div>
  );
}

// === Simulation Logic ===
export function simulateDecision(
  base: { scores: Record<string, number[]>; winner: string },
  alternatives: { id: string; recommended?: boolean }[],
  sim: SimulatorState,
): { adjustedScores: Record<string, number[]>; recommendedId: string } {
  // criteria order: Cost Efficiency, Implementation Speed, Risk Control, Scalability, Business Value, AWS Alignment
  const adjustedScores: Record<string, number[]> = {};

  for (const alt of alternatives) {
    const baseScores = base.scores[alt.id] || [5, 5, 5, 5, 5, 5];
    const adj = [...baseScores];

    // Budget adjustments
    if (sim.budget === 'low-cost') { adj[0] = Math.min(10, adj[0] + 2); adj[4] = Math.max(1, adj[4] - 1); }
    if (sim.budget === 'premium') { adj[0] = Math.max(1, adj[0] - 1); adj[4] = Math.min(10, adj[4] + 1); adj[3] = Math.min(10, adj[3] + 1); }

    // Priority adjustments
    if (sim.priority === 'speed') { adj[1] = Math.min(10, adj[1] + 2); adj[2] = Math.max(1, adj[2] - 1); }
    if (sim.priority === 'security') { adj[2] = Math.min(10, adj[2] + 2); adj[1] = Math.max(1, adj[1] - 1); }
    if (sim.priority === 'cost') { adj[0] = Math.min(10, adj[0] + 2); adj[3] = Math.max(1, adj[3] - 1); }
    if (sim.priority === 'scalability') { adj[3] = Math.min(10, adj[3] + 2); adj[0] = Math.max(1, adj[0] - 1); }
    if (sim.priority === 'innovation') { adj[4] = Math.min(10, adj[4] + 2); adj[5] = Math.min(10, adj[5] + 1); }

    // Risk tolerance
    if (sim.risk === 'low') { adj[2] = Math.min(10, adj[2] + 2); adj[1] = Math.max(1, adj[1] - 1); }
    if (sim.risk === 'high') { adj[2] = Math.max(1, adj[2] - 2); adj[1] = Math.min(10, adj[1] + 1); adj[4] = Math.min(10, adj[4] + 1); }

    // Time-to-market
    if (sim.time === '4-weeks') { adj[1] = Math.min(10, adj[1] + 2); adj[3] = Math.max(1, adj[3] - 1); }
    if (sim.time === '12-weeks') { adj[1] = Math.max(1, adj[1] - 1); adj[3] = Math.min(10, adj[3] + 1); adj[4] = Math.min(10, adj[4] + 1); }

    // Cloud maturity
    if (sim.maturity === 'beginner') { adj[2] = Math.min(10, adj[2] + 1); adj[1] = Math.min(10, adj[1] + 1); }
    if (sim.maturity === 'advanced') { adj[3] = Math.min(10, adj[3] + 1); adj[4] = Math.min(10, adj[4] + 1); }

    adjustedScores[alt.id] = adj;
  }

  // Pick winner by total
  let maxTotal = -1;
  let recommendedId = base.winner;
  for (const alt of alternatives) {
    const total = adjustedScores[alt.id].reduce((a, b) => a + b, 0);
    if (total > maxTotal) {
      maxTotal = total;
      recommendedId = alt.id;
    }
  }

  return { adjustedScores, recommendedId };
}
