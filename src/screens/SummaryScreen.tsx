import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, CheckCircle2, RotateCcw, FileText, Target, Layers, TrendingUp, AlertTriangle, ArrowRight } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';

export function SummaryScreen() {
  const { state, reset } = useNavigation();
  const summary = state.mockResults?.summary;
  const [showToast, setShowToast] = useState(false);

  if (!summary) return null;

  const handleExport = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  const sections = [
    { icon: FileText, title: 'Problema', content: summary.problem, color: '#EF4444' },
    { icon: Target, title: 'Recomendación', content: summary.recommendation, color: '#10B981' },
    { icon: Layers, title: 'Arquitectura', content: summary.architectureOverview, color: '#FF9900' },
    { icon: TrendingUp, title: 'Impacto', content: summary.impact, color: '#3B82F6' },
    { icon: AlertTriangle, title: 'Riesgos', content: summary.risks, color: '#F59E0B' },
    { icon: ArrowRight, title: 'Próximos Pasos', content: summary.nextSteps.join(' • '), color: '#06B6D4' },
  ];

  return (
    <div className="min-h-screen bg-bg-primary p-6 md:p-10 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Resumen Ejecutivo</h1>
          <p className="text-text-secondary">Informe consolidado del análisis del comité virtual</p>
        </motion.div>

        <div className="space-y-4">
          {sections.map((section, i) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-bg-secondary/60 border border-bg-tertiary/50 rounded-xl p-5"
            >
              <div className="flex items-center gap-2 mb-2">
                <section.icon className="w-4 h-4" style={{ color: section.color }} />
                <h3 className="text-sm font-semibold text-text-primary">{section.title}</h3>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{section.content}</p>
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-6 py-3 bg-cloud-blue hover:bg-cloud-blue-light text-white font-semibold rounded-xl transition-colors"
          >
            <Download className="w-4 h-4" />
            Exportar resumen
          </button>
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 px-6 py-3 bg-bg-secondary border border-bg-tertiary text-text-secondary hover:text-text-primary font-medium rounded-xl transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Nuevo análisis
          </button>
        </motion.div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 bg-success-green/90 text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 z-50"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-medium text-sm">Resumen exportado exitosamente</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
