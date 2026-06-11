import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight, TrendingUp, Layers, AlertTriangle, Flag, Award, Clock, DollarSign, Zap, Shield, BarChart3, Scale, RotateCcw, FlaskConical } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';
import { agents } from '../data/agentDefinitions';
import { DecisionSimulator, simulateDecision, type SimulatorState } from '../components/DecisionSimulator';
import { whatIfScenarios, type WhatIfId } from '../data/mockWhatIf';
import type { LucideProps } from 'lucide-react';
import type { StrategicAlternative } from '../types';

function ScoreGauge({ label, value, icon: Icon, color }: { label: string; value: number; icon: React.ComponentType<LucideProps>; color: string }) {
  const percentage = (value / 10) * 100;
  const circumference = 2 * Math.PI * 36;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-20">
        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill="none" stroke="#334155" strokeWidth="4" />
          <motion.circle
            cx="40" cy="40" r="36" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Icon className="w-3.5 h-3.5 mb-0.5" style={{ color }} />
          <span className="text-lg font-bold text-text-primary">{value}</span>
        </div>
      </div>
      <span className="text-[10px] text-text-secondary mt-1.5 font-medium">{label}</span>
    </div>
  );
}

function AlternativeCard({ alt, isSelected }: { alt: StrategicAlternative; isSelected: boolean }) {
  return (
    <div className={`relative border rounded-xl p-4 transition-all duration-300 ${
      isSelected
        ? 'bg-success-green/5 border-success-green/40 shadow-lg shadow-success-green/10'
        : 'bg-bg-secondary/60 border-bg-tertiary/50 hover:border-bg-tertiary'
    }`}>
      {isSelected && (
        <div className="absolute -top-2.5 left-4 flex items-center gap-1 px-2 py-0.5 bg-success-green text-white text-[10px] font-bold rounded-full">
          <Award className="w-3 h-3" /> RECOMENDADA
        </div>
      )}
      <h4 className="text-sm font-semibold text-text-primary mt-1 mb-1.5">{alt.name}</h4>
      <p className="text-xs text-text-secondary mb-3 leading-relaxed">{alt.description}</p>
      <div className="grid grid-cols-2 gap-2 text-[10px]">
        <div className="flex items-center gap-1 text-text-muted"><DollarSign className="w-3 h-3 text-warning-amber" /> {alt.estimatedCost}</div>
        <div className="flex items-center gap-1 text-text-muted"><Clock className="w-3 h-3 text-cloud-blue" /> {alt.deliveryTime}</div>
        <div className="flex items-center gap-1 text-text-muted"><AlertTriangle className="w-3 h-3 text-risk-red" /> Riesgo: {alt.riskLevel}</div>
        <div className="flex items-center gap-1 text-text-muted"><Layers className="w-3 h-3 text-tech-cyan" /> Complejidad: {alt.complexity}/10</div>
      </div>
      <div className="mt-2 pt-2 border-t border-bg-tertiary/30">
        <p className="text-[10px] text-success-green"><span className="font-medium">Ideal para:</span> {alt.bestFor}</p>
        <p className="text-[10px] text-risk-red/80 mt-0.5"><span className="font-medium">Drawback:</span> {alt.mainDrawback}</p>
      </div>
    </div>
  );
}

export function ConsensusDecisionScreen() {
  const { state, markComplete, goForward } = useNavigation();
  const [activeTab, setActiveTab] = useState<'recommendation' | 'alternatives' | 'matrix' | 'wellarch'>('recommendation');
  const [simState, setSimState] = useState<SimulatorState>({
    budget: 'balanced',
    priority: 'scalability',
    risk: 'medium',
    time: '8-weeks',
    maturity: 'intermediate',
  });
  const [simRunning, setSimRunning] = useState(false);
  const [simConfidence, setSimConfidence] = useState(0);
  const [activeWhatIf, setActiveWhatIf] = useState<WhatIfId | null>(null);

  const consensus = state.mockResults?.consensus;
  const alternatives = state.mockResults?.strategicAlternatives ?? [];
  const matrix = state.mockResults?.decisionMatrix;
  const businessImpact = state.mockResults?.businessImpact;
  const tradeoffs = state.mockResults?.tradeoffs ?? [];
  const wellArchitected = state.mockResults?.wellArchitected;
  const costValueMap = state.mockResults?.costValueMap ?? [];
  const warRoom = state.mockResults?.warRoom ?? [];
  const futureProjection = state.mockResults?.futureProjection ?? [];

  const activeWhatIfData = whatIfScenarios.find(s => s.id === activeWhatIf);

  // Simulated decision based on user priorities
  const simulation = useMemo(() => {
    if (!matrix) return null;
    return simulateDecision(matrix, alternatives, simState);
  }, [matrix, alternatives, simState]);

  const recommendedAltId = simulation?.recommendedId ?? matrix?.winner ?? '';
  const recommendedAlt = alternatives.find(a => a.id === recommendedAltId);

  if (!consensus) return null;

  const handleContinue = () => {
    markComplete('consensus-decision');
    goForward();
  };

  const runExecutiveSimulation = () => {
    setSimRunning(true);
    setSimConfidence(0);
    const steps = [62, 74, 81, 88, 93];
    steps.forEach((conf, i) => {
      setTimeout(() => {
        setSimConfidence(conf);
        if (i === steps.length - 1) {
          setTimeout(() => setSimRunning(false), 1500);
        }
      }, (i + 1) * 1200);
    });
  };

  const tabs = [
    { id: 'recommendation' as const, label: 'Recomendación', icon: Award },
    { id: 'alternatives' as const, label: 'Alternativas', icon: Scale },
    { id: 'matrix' as const, label: 'Matrix', icon: BarChart3 },
    { id: 'wellarch' as const, label: 'Well-Architected', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-bg-primary p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-success-green/10 border border-success-green/20 text-success-green text-sm font-medium mb-3">
            <CheckCircle2 className="w-4 h-4" /> Board Consensus Achieved
          </div>
          <h1 className="text-3xl font-bold text-text-primary">Executive Recommendation</h1>
        </motion.div>

        {/* Decision Simulator */}
        <DecisionSimulator value={simState} onChange={setSimState} />

        {/* Simulated Recommendation Badge */}
        {recommendedAlt && simulation && recommendedAlt.id !== matrix?.winner && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-tech-cyan/5 border border-tech-cyan/20 rounded-xl p-3 mb-4 flex items-center gap-3"
          >
            <Zap className="w-5 h-5 text-tech-cyan shrink-0" />
            <div>
              <p className="text-xs font-semibold text-tech-cyan">Recomendación actualizada por tus prioridades</p>
              <p className="text-[11px] text-text-secondary">
                Con tus ajustes, la opción recomendada cambia a: <span className="font-bold text-text-primary">{recommendedAlt.name}</span>
              </p>
            </div>
          </motion.div>
        )}

        {/* What-If Simulator */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-bg-secondary/40 border border-warning-amber/15 rounded-xl p-4 mb-5"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-warning-amber" />
              <span className="text-xs font-semibold text-text-primary">What-If Simulator</span>
              <span className="text-[9px] text-text-muted">— Test business disruptions</span>
            </div>
            {activeWhatIf && (
              <button onClick={() => setActiveWhatIf(null)} className="flex items-center gap-1 text-[10px] text-text-muted hover:text-text-primary px-2 py-1 rounded-md hover:bg-bg-tertiary/30">
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {whatIfScenarios.map((scenario) => (
              <button
                key={scenario.id}
                onClick={() => setActiveWhatIf(activeWhatIf === scenario.id ? null : scenario.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-[11px] font-medium border transition-all duration-200 ${
                  activeWhatIf === scenario.id
                    ? 'bg-warning-amber/10 border-warning-amber/40 text-warning-amber shadow-sm'
                    : 'bg-bg-primary/40 border-bg-tertiary/30 text-text-secondary hover:border-warning-amber/20 hover:text-text-primary'
                }`}
              >
                <span>{scenario.emoji}</span> {scenario.label}
              </button>
            ))}
          </div>
          <AnimatePresence>
            {activeWhatIfData && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 pt-3 border-t border-bg-tertiary/20"
              >
                <div className="flex items-start gap-2 bg-warning-amber/5 border border-warning-amber/20 rounded-lg p-3">
                  <div className="w-2 h-2 rounded-full bg-warning-amber mt-1.5 shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-warning-amber">
                      {agents.find(a => a.id === activeWhatIfData.warRoomReaction.agentId)?.name ?? 'Consensus Engine'}:
                    </span>
                    <p className="text-[11px] text-text-secondary mt-0.5">{activeWhatIfData.warRoomReaction.text}</p>
                  </div>
                </div>
                {activeWhatIfData.recommendsOption !== 1 && (
                  <p className="text-[10px] text-tech-cyan mt-2 font-medium">
                    ⚡ Recomendación cambia a: {alternatives[activeWhatIfData.recommendsOption]?.name}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Digital Twin Preview Card */}
        {futureProjection.length > 0 && activeTab === 'recommendation' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-r from-success-green/5 to-tech-cyan/5 border border-success-green/15 rounded-xl p-4 mb-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-success-green" />
                <span className="text-xs font-semibold text-text-primary">Digital Twin — 12 Month Projection</span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-3 mt-3">
              {futureProjection.map((m) => {
                const adjustedAutomation = activeWhatIfData
                  ? Math.max(5, m.automationLevel + (m.month > 0 ? activeWhatIfData.futureAutomationDelta * (m.month / 12) : 0))
                  : m.automationLevel;
                return (
                  <div key={m.month} className="text-center">
                    <p className="text-[9px] text-text-muted mb-1">{m.month === 0 ? 'Now' : `M${m.month}`}</p>
                    <div className="relative w-10 h-10 mx-auto mb-1">
                      <svg className="w-10 h-10 -rotate-90" viewBox="0 0 40 40">
                        <circle cx="20" cy="20" r="16" fill="none" stroke="#334155" strokeWidth="3" />
                        <circle cx="20" cy="20" r="16" fill="none"
                          stroke={adjustedAutomation > 70 ? '#10B981' : adjustedAutomation > 30 ? '#F59E0B' : '#EF4444'}
                          strokeWidth="3" strokeLinecap="round"
                          strokeDasharray={`${adjustedAutomation} ${100 - adjustedAutomation}`}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-text-primary">
                        {Math.round(adjustedAutomation)}%
                      </span>
                    </div>
                    <p className="text-[8px] text-text-muted">{m.monthlyCost}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Business Impact Strip */}
        {businessImpact && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6"
          >
            {[
              { label: 'Tiempo ahorrado', value: businessImpact.timeSaved, icon: Clock, color: 'text-cloud-blue' },
              { label: 'Reducción coste', value: businessImpact.costReduction, icon: DollarSign, color: 'text-success-green' },
              { label: 'Esfuerzo entrega', value: businessImpact.deliveryEffort, icon: Zap, color: 'text-warning-amber' },
              { label: 'Nivel de riesgo', value: businessImpact.riskLevel, icon: Shield, color: 'text-risk-red' },
              { label: 'Confianza', value: `${businessImpact.confidence}%`, icon: TrendingUp, color: 'text-tech-cyan' },
            ].map((item) => (
              <div key={item.label} className="bg-bg-secondary/50 border border-bg-tertiary/30 rounded-lg p-3 text-center">
                <item.icon className={`w-4 h-4 mx-auto mb-1 ${item.color}`} />
                <p className="text-xs font-bold text-text-primary">{item.value}</p>
                <p className="text-[10px] text-text-muted">{item.label}</p>
              </div>
            ))}
          </motion.div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-bg-secondary/40 p-1 rounded-lg w-fit mx-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === tab.id ? 'bg-cloud-blue/20 text-cloud-blue' : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" /> {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'recommendation' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* Main Recommendation */}
            <div className="bg-bg-secondary/60 border border-bg-tertiary/50 rounded-2xl p-6">
              <h2 className="text-xs font-semibold text-tech-cyan uppercase tracking-wider mb-3">Recomendación Estratégica</h2>
              <p className="text-text-primary text-lg leading-relaxed mb-4">{consensus.recommendation}</p>
              <div className="bg-bg-primary/50 border border-bg-tertiary/30 rounded-lg p-4">
                <h3 className="text-xs font-semibold text-success-green mb-2">¿Por qué esta opción?</h3>
                <p className="text-sm text-text-secondary">{consensus.whyThisOption}</p>
              </div>
            </div>

            {/* Scores */}
            <div className="flex justify-center gap-8">
              <ScoreGauge label="Impacto" value={consensus.scores.impact} icon={TrendingUp} color="#10B981" />
              <ScoreGauge label="Complejidad" value={consensus.scores.complexity} icon={Layers} color="#F59E0B" />
              <ScoreGauge label="Riesgo" value={consensus.scores.risk} icon={AlertTriangle} color="#EF4444" />
              <ScoreGauge label="Prioridad" value={consensus.scores.priority} icon={Flag} color="#3B82F6" />
            </div>

            {/* Key Trade-offs + Impact + Risk */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-bg-secondary/40 border border-bg-tertiary/30 rounded-xl p-4">
                <h3 className="text-xs font-semibold text-warning-amber uppercase mb-2">Key Trade-offs</h3>
                <ul className="space-y-1.5">
                  {consensus.keyTradeoffs.map((t, i) => (
                    <li key={i} className="text-xs text-text-secondary flex items-start gap-1.5">
                      <Scale className="w-3 h-3 mt-0.5 text-warning-amber shrink-0" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-bg-secondary/40 border border-bg-tertiary/30 rounded-xl p-4">
                <h3 className="text-xs font-semibold text-success-green uppercase mb-2">Impacto Esperado</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{consensus.expectedBusinessImpact}</p>
                <h3 className="text-xs font-semibold text-risk-red uppercase mt-3 mb-1">Riesgo Principal</h3>
                <p className="text-xs text-text-secondary">{consensus.mainRisk}</p>
              </div>
              <div className="bg-bg-secondary/40 border border-bg-tertiary/30 rounded-xl p-4">
                <h3 className="text-xs font-semibold text-cloud-blue uppercase mb-2">Próxima Decisión</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{consensus.nextDecisionRequired}</p>
              </div>
            </div>

            {/* Board Closure */}
            <div className="flex flex-col items-center">
              <p className="text-[10px] text-text-muted uppercase tracking-wider mb-3">Especialistas en Acuerdo</p>
              <div className="flex items-center gap-2">
                {agents.map((agent, i) => (
                  <motion.div key={agent.id} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 + i * 0.08 }}
                    className="w-8 h-8 rounded-full border-2 flex items-center justify-center" style={{ borderColor: agent.color, backgroundColor: `${agent.color}15` }}>
                    <CheckCircle2 className="w-3.5 h-3.5" style={{ color: agent.color }} />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'alternatives' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {alternatives.map((alt) => (
                <AlternativeCard key={alt.id} alt={alt} isSelected={alt.id === recommendedAltId} />
              ))}
            </div>

            {/* Cost vs Value Map */}
            {costValueMap.length > 0 && (
              <div className="bg-bg-secondary/40 border border-bg-tertiary/30 rounded-xl p-5">
                <h3 className="text-xs font-semibold text-text-primary mb-4">Cost vs Business Value</h3>
                <div className="relative h-48 border-l border-b border-bg-tertiary/50 ml-8 mr-4">
                  {/* Y axis label */}
                  <span className="absolute -left-8 top-0 text-[9px] text-text-muted -rotate-90 origin-left translate-y-16">Value →</span>
                  {/* X axis label */}
                  <span className="absolute -bottom-5 right-0 text-[9px] text-text-muted">Cost / Complexity →</span>
                  {/* Grid lines */}
                  <div className="absolute inset-0 grid grid-cols-10 grid-rows-10">
                    {[...Array(10)].map((_, i) => (
                      <div key={i} className="border-r border-b border-bg-tertiary/10" />
                    ))}
                  </div>
                  {/* Bubbles */}
                  {costValueMap.map((point) => {
                    const alt = alternatives.find(a => a.id === point.alternativeId);
                    const isRecommended = point.alternativeId === recommendedAltId;
                    return (
                      <motion.div
                        key={point.alternativeId}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.3, type: 'spring' }}
                        className={`absolute flex flex-col items-center -translate-x-1/2 translate-y-1/2 ${isRecommended ? 'z-10' : ''}`}
                        style={{ left: `${point.cost * 10}%`, bottom: `${point.value * 10}%` }}
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-[9px] font-bold border-2 transition-all ${
                          isRecommended
                            ? 'bg-success-green/20 border-success-green text-success-green shadow-[0_0_12px_rgba(16,185,129,0.4)]'
                            : 'bg-bg-secondary border-bg-tertiary text-text-muted'
                        }`}>
                          {point.value}
                        </div>
                        <span className={`text-[8px] mt-1 whitespace-nowrap ${isRecommended ? 'text-success-green font-bold' : 'text-text-muted'}`}>
                          {alt?.name?.split(' ').slice(0, 2).join(' ')}
                        </span>
                        {isRecommended && <span className="text-[7px] text-success-green">★ Recommended</span>}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Trade-offs */}
            {tradeoffs.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
                  <Scale className="w-4 h-4 text-warning-amber" /> Key Trade-offs Detected
                </h3>
                <div className="space-y-3">
                  {tradeoffs.slice(0, 4).map((tradeoff) => {
                    const agent1 = agents.find(a => a.id === tradeoff.perspective1.agentId);
                    const agent2 = agents.find(a => a.id === tradeoff.perspective2.agentId);
                    return (
                      <div key={tradeoff.id} className="bg-bg-secondary/40 border border-bg-tertiary/30 rounded-xl p-4">
                        <h4 className="text-xs font-semibold text-text-primary mb-2">{tradeoff.title}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-2">
                          <div className="bg-bg-primary/50 rounded-lg p-2.5">
                            <span className="text-[10px] font-bold" style={{ color: agent1?.color }}>{agent1?.name}</span>
                            <p className="text-[11px] text-text-secondary mt-0.5">{tradeoff.perspective1.position}</p>
                          </div>
                          <div className="bg-bg-primary/50 rounded-lg p-2.5">
                            <span className="text-[10px] font-bold" style={{ color: agent2?.color }}>{agent2?.name}</span>
                            <p className="text-[11px] text-text-secondary mt-0.5">{tradeoff.perspective2.position}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-1.5 bg-success-green/5 border border-success-green/20 rounded-lg p-2">
                          <CheckCircle2 className="w-3 h-3 text-success-green mt-0.5 shrink-0" />
                          <p className="text-[11px] text-success-green/90">{tradeoff.resolution}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'matrix' && matrix && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Decision Matrix Table */}
            <div className="bg-bg-secondary/60 border border-bg-tertiary/50 rounded-2xl p-6 overflow-x-auto">
              <h3 className="text-sm font-semibold text-text-primary mb-4">Decision Matrix — Comparación de Alternativas</h3>
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-bg-tertiary/30">
                    <th className="text-left py-2 text-text-muted font-medium">Criterio</th>
                    {alternatives.map((alt) => (
                      <th key={alt.id} className={`text-center py-2 font-medium ${alt.recommended ? 'text-success-green' : 'text-text-secondary'}`}>
                        {alt.name.split(' ').slice(0, 2).join(' ')}
                        {alt.recommended && <Award className="w-3 h-3 inline ml-1" />}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {matrix.criteria.map((criterion, ci) => (
                    <tr key={criterion} className="border-b border-bg-tertiary/20">
                      <td className="py-2.5 text-text-secondary">{criterion}</td>
                      {alternatives.map((alt) => {
                        const score = simulation?.adjustedScores[alt.id]?.[ci] ?? matrix.scores[alt.id]?.[ci] ?? 0;
                        const isWinner = alt.id === recommendedAltId;
                        return (
                          <td key={alt.id} className="text-center py-2.5">
                            <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                              score >= 8 ? 'bg-success-green/20 text-success-green' :
                              score >= 5 ? 'bg-warning-amber/20 text-warning-amber' :
                              'bg-risk-red/20 text-risk-red'
                            } ${isWinner ? 'ring-1 ring-success-green/30' : ''}`}>
                              {score}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  {/* Total row */}
                  <tr className="font-semibold">
                    <td className="py-3 text-text-primary">TOTAL</td>
                    {alternatives.map((alt) => {
                      const total = (simulation?.adjustedScores[alt.id] ?? matrix.scores[alt.id])?.reduce((a, b) => a + b, 0) ?? 0;
                      const isWinner = alt.id === recommendedAltId;
                      return (
                        <td key={alt.id} className={`text-center py-3 ${isWinner ? 'text-success-green' : 'text-text-primary'}`}>
                          {total}/60 {isWinner && '🏆'}
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Reasoning */}
            <div className="mt-4 bg-bg-secondary/40 border border-success-green/20 rounded-xl p-4">
              <h3 className="text-xs font-semibold text-success-green uppercase mb-2 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" /> ¿Por qué el Board recomienda esta opción?
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">{matrix.reasoning}</p>
            </div>
          </motion.div>
        )}

        {/* Well-Architected Tab */}
        {activeTab === 'wellarch' && wellArchitected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="bg-bg-secondary/60 border border-bg-tertiary/50 rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-text-primary mb-2">AWS Well-Architected Assessment</h3>
              <p className="text-xs text-text-muted mb-5">Madurez arquitectónica antes y después de implementar la recomendación</p>
              <div className="space-y-3">
                {([
                  { key: 'operationalExcellence' as const, label: 'Operational Excellence', color: '#3B82F6' },
                  { key: 'security' as const, label: 'Security', color: '#EF4444' },
                  { key: 'reliability' as const, label: 'Reliability', color: '#8B5CF6' },
                  { key: 'performance' as const, label: 'Performance Efficiency', color: '#F59E0B' },
                  { key: 'costOptimization' as const, label: 'Cost Optimization', color: '#10B981' },
                  { key: 'sustainability' as const, label: 'Sustainability', color: '#06B6D4' },
                ]).map((pillar) => {
                  const current = wellArchitected.current[pillar.key];
                  const target = wellArchitected.target[pillar.key];
                  return (
                    <div key={pillar.key} className="flex items-center gap-3">
                      <span className="text-[10px] text-text-secondary w-40 shrink-0">{pillar.label}</span>
                      <div className="flex-1 flex items-center gap-2">
                        <div className="flex-1 h-3 bg-bg-tertiary/50 rounded-full overflow-hidden relative">
                          {/* Current (gray) */}
                          <div className="absolute inset-y-0 left-0 bg-bg-tertiary rounded-full" style={{ width: `${current * 10}%` }} />
                          {/* Target (colored) */}
                          <motion.div
                            className="absolute inset-y-0 left-0 rounded-full"
                            style={{ backgroundColor: pillar.color }}
                            initial={{ width: `${current * 10}%` }}
                            animate={{ width: `${target * 10}%` }}
                            transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
                          />
                        </div>
                        <span className="text-[10px] text-text-muted w-8">{current}</span>
                        <span className="text-[10px] text-text-muted">→</span>
                        <span className="text-[10px] font-bold" style={{ color: pillar.color }}>{target}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center gap-4 mt-4 pt-3 border-t border-bg-tertiary/30">
                <div className="flex items-center gap-1.5 text-[10px] text-text-muted">
                  <div className="w-3 h-2 bg-bg-tertiary rounded-sm" /> Current State
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-text-muted">
                  <div className="w-3 h-2 bg-tech-cyan rounded-sm" /> Target State
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Board War Room — compact expert transcript */}
        {activeTab === 'recommendation' && warRoom.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-6 bg-bg-secondary/40 border border-bg-tertiary/30 rounded-xl p-4"
          >
            <h3 className="text-xs font-semibold text-text-primary mb-3 flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-warning-amber" /> Board War Room — Decision Transcript
            </h3>
            <div className="space-y-2">
              {warRoom.map((msg, i) => {
                const agent = msg.agentId === 'consensus' ? null : agents.find(a => a.id === msg.agentId);
                const color = agent?.color ?? '#10B981';
                const name = agent?.name ?? 'Consensus Engine';
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9 + i * 0.08 }}
                    className={`flex items-start gap-2 p-2 rounded-lg ${
                      msg.type === 'resolution' ? 'bg-success-green/5 border border-success-green/20' :
                      msg.type === 'challenge' ? 'bg-warning-amber/5' : 'bg-bg-primary/30'
                    }`}
                  >
                    <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: color }} />
                    <div>
                      <span className="text-[10px] font-bold" style={{ color }}>{name}</span>
                      <p className="text-[11px] text-text-secondary leading-relaxed">{msg.text}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Executive Board Simulation Mode */}
        {activeTab === 'recommendation' && !simRunning && simConfidence === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 text-center"
          >
            <button
              onClick={runExecutiveSimulation}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-tech-cyan/10 border border-tech-cyan/30 text-tech-cyan text-sm font-medium rounded-xl hover:bg-tech-cyan/20 transition-all"
            >
              <Zap className="w-4 h-4" /> Start Executive Simulation
            </button>
          </motion.div>
        )}

        {/* Simulation Running Overlay */}
        {activeTab === 'recommendation' && (simRunning || simConfidence > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 bg-gradient-to-r from-tech-cyan/5 to-cloud-blue/5 border border-tech-cyan/20 rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-tech-cyan uppercase">Executive Simulation</h3>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-text-muted">Board Confidence</span>
                <motion.span
                  key={simConfidence}
                  initial={{ scale: 1.3 }}
                  animate={{ scale: 1 }}
                  className={`text-lg font-bold ${simConfidence >= 90 ? 'text-success-green' : simConfidence >= 75 ? 'text-tech-cyan' : 'text-warning-amber'}`}
                >
                  {simConfidence}%
                </motion.span>
              </div>
            </div>
            <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${simConfidence >= 90 ? 'bg-success-green' : simConfidence >= 75 ? 'bg-tech-cyan' : 'bg-warning-amber'}`}
                animate={{ width: `${simConfidence}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            {!simRunning && simConfidence >= 90 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-3 text-center"
              >
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-success-green/10 border border-success-green/30 rounded-full text-success-green text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> BOARD DECISION APPROVED
                </span>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Continue */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-center mt-8">
          <button onClick={handleContinue} className="inline-flex items-center gap-2 px-6 py-3 bg-cloud-blue hover:bg-cloud-blue-light text-white font-semibold rounded-xl transition-colors">
            Ver arquitectura propuesta <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
