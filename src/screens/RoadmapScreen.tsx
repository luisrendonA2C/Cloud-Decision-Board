import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, CheckSquare, AlertTriangle } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';

const phaseColors = ['#3B82F6', '#8B5CF6', '#06B6D4', '#F59E0B', '#10B981'];

export function RoadmapScreen() {
  const { state, markComplete, goForward } = useNavigation();
  const roadmap = state.mockResults?.roadmap ?? [];

  useEffect(() => { markComplete('roadmap'); }, [markComplete]);

  return (
    <div className="min-h-screen bg-bg-primary p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Roadmap de Implementación</h1>
          <p className="text-text-secondary">Plan por fases con objetivos, entregables y riesgos</p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-bg-tertiary hidden md:block" />

          <div className="space-y-6">
            {roadmap.map((phase, i) => (
              <motion.div
                key={phase.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                className="relative pl-0 md:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 top-6 w-5 h-5 rounded-full border-2 hidden md:flex items-center justify-center" style={{ borderColor: phaseColors[i], backgroundColor: `${phaseColors[i]}20` }}>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: phaseColors[i] }} />
                </div>

                <div className="bg-bg-secondary/60 border border-bg-tertiary/50 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-text-primary flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded" style={{ backgroundColor: `${phaseColors[i]}20`, color: phaseColors[i] }}>
                        Fase {i + 1}
                      </span>
                      {phase.name}
                    </h3>
                    <span className="text-xs text-text-muted flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {phase.duration}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mb-3">{phase.objective}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-[10px] text-success-green font-semibold uppercase mb-1.5 flex items-center gap-1"><CheckSquare className="w-3 h-3" /> Entregables</h4>
                      <ul className="space-y-1">
                        {phase.deliverables.map((d, j) => (
                          <li key={j} className="text-xs text-text-secondary flex items-start gap-1.5">
                            <span className="text-success-green mt-0.5">•</span> {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[10px] text-warning-amber font-semibold uppercase mb-1.5 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> Riesgos</h4>
                      <ul className="space-y-1">
                        {phase.risks.map((r, j) => (
                          <li key={j} className="text-xs text-text-secondary flex items-start gap-1.5">
                            <span className="text-warning-amber mt-0.5">•</span> {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <button onClick={() => goForward()} className="inline-flex items-center gap-2 px-6 py-3 bg-cloud-blue hover:bg-cloud-blue-light text-white font-semibold rounded-xl transition-colors">
            Ver resumen ejecutivo <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
