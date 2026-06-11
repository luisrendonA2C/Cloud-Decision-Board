import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Monitor, Globe, Server, Brain, Users, Database, HardDrive, BarChart3, Cpu, X, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';
import type { ArchitectureComponentDetail } from '../types';
import type { LucideProps } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Monitor, Globe, Server, Brain, Users, Database, HardDrive, BarChart3, Cpu,
};

interface TierItem {
  icon: string;
  name: string;
  sub: string;
  connections?: string[]; // names of connected components
}

const tiers: { label: string; color: string; items: TierItem[] }[] = [
  {
    label: 'Client Tier',
    color: '#3B82F6',
    items: [
      { icon: 'Monitor', name: 'User', sub: 'Browser', connections: ['Frontend Web'] },
      { icon: 'Globe', name: 'Frontend Web', sub: 'React App', connections: ['API Gateway'] },
    ],
  },
  {
    label: 'Processing Tier',
    color: '#FF9900',
    items: [
      { icon: 'Server', name: 'API Gateway', sub: 'REST API', connections: ['Lambda Coordinator'] },
      { icon: 'Server', name: 'Lambda Coordinator', sub: 'Orchestrator', connections: ['Amazon Bedrock', 'Specialist Agents'] },
      { icon: 'Brain', name: 'Amazon Bedrock', sub: 'Foundation Models', connections: ['Specialist Agents'] },
      { icon: 'Users', name: 'Specialist Agents', sub: '6 AI Agents', connections: ['Consensus Engine'] },
      { icon: 'Cpu', name: 'Consensus Engine', sub: 'Decision Maker', connections: ['DynamoDB', 'S3 Reports'] },
    ],
  },
  {
    label: 'Data Tier',
    color: '#10B981',
    items: [
      { icon: 'Database', name: 'DynamoDB', sub: 'NoSQL Store', connections: ['Dashboard'] },
      { icon: 'HardDrive', name: 'S3 Reports', sub: 'Object Storage', connections: ['Dashboard'] },
      { icon: 'BarChart3', name: 'Dashboard', sub: 'QuickSight' },
    ],
  },
];

const allItems = tiers.flatMap(t => t.items);

export function ArchitectureScreen() {
  const { state, markComplete, goForward } = useNavigation();
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [disabledServices, setDisabledServices] = useState<Set<string>>(new Set());
  const archDetails = state.mockResults?.architectureDetails ?? {};

  useEffect(() => { markComplete('architecture'); }, [markComplete]);

  const detail: ArchitectureComponentDetail | undefined = selectedComponent ? archDetails[selectedComponent] : undefined;

  // Get connected components for highlighting
  const selectedItem = allItems.find(i => i.name === selectedComponent);
  const connectedNames = new Set(selectedItem?.connections ?? []);
  allItems.forEach(item => {
    if (item.connections?.includes(selectedComponent ?? '')) {
      connectedNames.add(item.name);
    }
  });

  const toggleService = (name: string) => {
    setDisabledServices(prev => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name); else next.add(name);
      return next;
    });
  };

  // Architecture Impact Scores (affected by disabled services)
  const baseScores = { resilience: 8, cost: 7, security: 8, speed: 7 };
  const impactScores = {
    resilience: Math.max(2, baseScores.resilience - disabledServices.size * 1.5),
    cost: Math.min(10, baseScores.cost + disabledServices.size * 0.5),
    security: Math.max(3, baseScores.security - (disabledServices.has('API Gateway') ? 2 : 0) - (disabledServices.has('DynamoDB') ? 1 : 0)),
    speed: Math.min(10, baseScores.speed + (disabledServices.has('Amazon Bedrock') ? 1 : 0)),
  };

  return (
    <div className="min-h-screen bg-bg-primary p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-4">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Architecture Playground</h1>
          <p className="text-text-secondary text-sm">Explora, activa/desactiva servicios y observa el impacto en la arquitectura</p>
        </motion.div>

        {/* Architecture Impact Scores */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center gap-4 mb-5">
          {([
            { key: 'resilience', label: 'Resilience', color: '#8B5CF6' },
            { key: 'cost', label: 'Cost Eff.', color: '#10B981' },
            { key: 'security', label: 'Security', color: '#EF4444' },
            { key: 'speed', label: 'Speed', color: '#3B82F6' },
          ] as const).map(({ key, label, color }) => (
            <div key={key} className="flex items-center gap-2 bg-bg-secondary/40 border border-bg-tertiary/30 rounded-lg px-3 py-2">
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold" style={{ backgroundColor: `${color}20`, color }}>
                {Math.round(impactScores[key])}
              </div>
              <span className="text-[10px] text-text-muted">{label}</span>
            </div>
          ))}
          {disabledServices.size > 0 && (
            <button onClick={() => setDisabledServices(new Set())} className="flex items-center gap-1 text-[10px] text-text-muted hover:text-text-primary px-2 py-1 rounded-md hover:bg-bg-tertiary/30">
              <RefreshCw className="w-3 h-3" /> Reset
            </button>
          )}
        </motion.div>

        <div className="flex gap-5">
          {/* Diagram */}
          <div className="flex-1 space-y-3">
            {tiers.map((tier, tierIdx) => (
              <motion.div
                key={tier.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: tierIdx * 0.12 }}
                className="bg-bg-secondary/40 border border-bg-tertiary/30 rounded-xl p-4"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: tier.color }} />
                  <h3 className="text-[10px] font-semibold text-text-muted uppercase tracking-wider">{tier.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2.5 justify-center">
                  {tier.items.map((item) => {
                    const Icon = iconMap[item.icon] || Server;
                    const isSelected = selectedComponent === item.name;
                    const isConnected = connectedNames.has(item.name);
                    const hasDetail = !!archDetails[item.name];
                    const isDimmed = selectedComponent && !isSelected && !isConnected;
                    const isDisabled = disabledServices.has(item.name);
                    const canToggle = item.name !== 'User' && item.name !== 'Frontend Web';
                    return (
                      <div key={item.name} className="relative group">
                        <motion.button
                          whileHover={{ scale: isDisabled ? 1 : 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => hasDetail && !isDisabled && setSelectedComponent(isSelected ? null : item.name)}
                          className={`flex flex-col items-center gap-1 bg-bg-primary border rounded-lg p-3 w-24 transition-all duration-300 ${
                            isDisabled
                              ? 'border-risk-red/30 opacity-30 grayscale'
                              : isSelected
                                ? 'border-tech-cyan/60 shadow-[0_0_15px_rgba(6,182,212,0.3)] bg-tech-cyan/5'
                                : isConnected
                                  ? 'border-tech-cyan/30 bg-tech-cyan/5'
                                  : hasDetail
                                    ? 'border-bg-tertiary/50 hover:border-tech-cyan/30 cursor-pointer'
                                    : 'border-bg-tertiary/50'
                          } ${isDimmed && !isDisabled ? 'opacity-30' : ''}`}
                        >
                          <Icon className="w-5 h-5" style={{ color: isDisabled ? '#64748B' : isSelected ? '#06B6D4' : isConnected ? '#22D3EE' : tier.color }} />
                          <span className="text-[10px] font-medium text-text-primary text-center leading-tight">{item.name}</span>
                          <span className="text-[8px] text-text-muted text-center">{item.sub}</span>
                        </motion.button>
                        {/* Toggle button */}
                        {canToggle && (
                          <button
                            onClick={(e) => { e.stopPropagation(); toggleService(item.name); }}
                            className={`absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full text-[8px] font-bold border opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center ${
                              isDisabled
                                ? 'bg-success-green/20 border-success-green/40 text-success-green'
                                : 'bg-risk-red/20 border-risk-red/40 text-risk-red'
                            }`}
                            title={isDisabled ? 'Enable' : 'Disable'}
                          >
                            {isDisabled ? '✓' : '✕'}
                          </button>
                        )}
                        {isDisabled && (
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[7px] text-risk-red font-bold bg-bg-primary px-1 rounded">
                            OFF
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                {tierIdx < tiers.length - 1 && (
                  <div className="flex justify-center mt-3">
                    <motion.div
                      className="flex flex-col items-center"
                      animate={{ opacity: [0.3, 0.8, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <div className="w-px h-3 bg-tech-cyan/40" />
                      <motion.div
                        className="w-1.5 h-1.5 rounded-full bg-tech-cyan/60"
                        animate={{ y: [0, 6, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      />
                      <div className="w-px h-3 bg-tech-cyan/40" />
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Detail Panel */}
          <AnimatePresence mode="wait">
            {detail ? (
              <motion.div
                key={selectedComponent}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="w-72 shrink-0"
              >
                <div className="bg-bg-secondary border border-tech-cyan/20 rounded-xl p-4 sticky top-6 shadow-lg shadow-tech-cyan/5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-text-primary">{detail.name}</h3>
                    <button onClick={() => setSelectedComponent(null)} className="text-text-muted hover:text-text-primary p-1 rounded hover:bg-bg-tertiary/50">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-[11px] text-tech-cyan font-medium mb-3 leading-relaxed">{detail.whySelected}</p>

                  <div className="space-y-3">
                    <div>
                      <h4 className="text-[9px] font-bold text-success-green uppercase mb-1 flex items-center gap-1">
                        <CheckCircle2 className="w-2.5 h-2.5" /> Beneficios
                      </h4>
                      <ul className="space-y-0.5">
                        {detail.benefits.slice(0, 3).map((b, i) => (
                          <li key={i} className="text-[10px] text-text-secondary">+ {b}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-[9px] font-bold text-warning-amber uppercase mb-1 flex items-center gap-1">
                        <AlertTriangle className="w-2.5 h-2.5" /> Riesgos
                      </h4>
                      <ul className="space-y-0.5">
                        {detail.risks.slice(0, 3).map((r, i) => (
                          <li key={i} className="text-[10px] text-text-secondary">! {r}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-[9px] font-bold text-text-muted uppercase mb-1 flex items-center gap-1">
                        <RefreshCw className="w-2.5 h-2.5" /> Alternativas
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {detail.alternatives.slice(0, 4).map((a, i) => (
                          <span key={i} className="text-[9px] px-1.5 py-0.5 bg-bg-tertiary/50 text-text-muted rounded">{a}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-72 shrink-0 flex items-center justify-center"
              >
                <div className="text-center text-text-muted/50 p-6">
                  <Cpu className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  <p className="text-xs">Selecciona un componente para ver detalles</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Disabled Services Impact */}
        {disabledServices.size > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 bg-risk-red/5 border border-risk-red/20 rounded-xl p-4">
            <h3 className="text-xs font-semibold text-risk-red mb-2">⚠ Architecture Impact — {disabledServices.size} service(s) disabled</h3>
            <div className="space-y-2">
              {Array.from(disabledServices).map(name => {
                const d = archDetails[name];
                return (
                  <div key={name} className="flex items-start gap-2 text-[11px]">
                    <span className="text-risk-red font-bold shrink-0">✕ {name}:</span>
                    <span className="text-text-secondary">
                      {d ? `${d.whySelected.split('.')[0]}. Alternatives: ${d.alternatives.slice(0, 2).join(', ')}` : 'Service unavailable'}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        <div className="mt-6 text-center">
          <button onClick={() => goForward()} className="inline-flex items-center gap-2 px-6 py-3 bg-cloud-blue hover:bg-cloud-blue-light text-white font-semibold rounded-xl transition-colors">
            Ver roadmap <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
