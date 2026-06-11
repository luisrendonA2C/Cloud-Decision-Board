import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';
import { demoScenarios } from '../data/demoScenarios';
import { getMockResults } from '../data/mockData';
import type { ChallengeFormData, ChallengeType, CompanySize, DemoScenarioId } from '../types';

const challengeTypes: { value: ChallengeType; label: string }[] = [
  { value: 'aws-migration', label: 'Migración AWS' },
  { value: 'automation', label: 'Automatización' },
  { value: 'generative-ai', label: 'IA Generativa' },
  { value: 'modernization', label: 'Modernización' },
  { value: 'cost-optimization', label: 'Optimización de Costes' },
  { value: 'security', label: 'Seguridad' },
  { value: 'custom-software', label: 'Software Personalizado' },
];

const companySizes: { value: CompanySize; label: string }[] = [
  { value: '1-50', label: '1-50 empleados' },
  { value: '51-200', label: '51-200 empleados' },
  { value: '201-1000', label: '201-1.000 empleados' },
  { value: '1001-5000', label: '1.001-5.000 empleados' },
  { value: '5000+', label: '5.000+ empleados' },
];

const emptyForm: ChallengeFormData = {
  companyName: '',
  industry: '',
  companySize: '201-1000',
  challengeType: 'automation',
  description: '',
  goal: '',
};

export function ChallengeInputScreen() {
  const { setChallenge, markComplete, goForward } = useNavigation();
  const [form, setForm] = useState<ChallengeFormData>(emptyForm);
  const [selectedScenario, setSelectedScenario] = useState<DemoScenarioId | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof ChallengeFormData, string>>>({});

  const handleScenario = (scenarioId: DemoScenarioId) => {
    const scenario = demoScenarios.find(s => s.id === scenarioId);
    if (scenario) {
      setForm(scenario.data);
      setSelectedScenario(scenarioId);
      setErrors({});
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ChallengeFormData, string>> = {};
    if (!form.companyName.trim()) newErrors.companyName = 'Requerido';
    if (!form.industry.trim()) newErrors.industry = 'Requerido';
    if (!form.description.trim()) newErrors.description = 'Requerido';
    if (!form.goal.trim()) newErrors.goal = 'Requerido';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const results = getMockResults(selectedScenario, form.challengeType);
    setChallenge(form, selectedScenario, results);
    markComplete('challenge-input');
    goForward();
  };

  return (
    <div className="min-h-screen bg-bg-primary p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-text-primary mb-2">Describe tu desafío</h1>
          <p className="text-text-secondary">Define el reto empresarial que el comité de especialistas analizará.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Demo Scenarios */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1"
          >
            <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-tech-cyan" />
              Escenarios Demo
            </h2>
            <div className="space-y-3">
              {demoScenarios.map((scenario) => (
                <button
                  key={scenario.id}
                  onClick={() => handleScenario(scenario.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                    selectedScenario === scenario.id
                      ? 'bg-cloud-blue/10 border-cloud-blue/40 shadow-lg shadow-cloud-blue/10'
                      : 'bg-bg-secondary border-bg-tertiary/50 hover:border-cloud-blue/20 hover:bg-bg-secondary/80'
                  }`}
                >
                  <h3 className="text-text-primary font-medium text-sm mb-1">{scenario.title}</h3>
                  <p className="text-text-muted text-xs leading-relaxed">{scenario.subtitle}</p>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="lg:col-span-2 bg-bg-secondary/60 border border-bg-tertiary/50 rounded-2xl p-6 md:p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              {/* Company Name */}
              <div>
                <label className="block text-xs font-medium text-text-muted mb-1.5">Empresa</label>
                <input
                  type="text"
                  maxLength={100}
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  className={`w-full bg-bg-primary border rounded-lg px-4 py-2.5 text-text-primary text-sm placeholder-text-muted/50 focus:outline-none focus:ring-2 focus:ring-cloud-blue/50 transition-all ${errors.companyName ? 'border-risk-red/50' : 'border-bg-tertiary'}`}
                  placeholder="Nombre de la empresa"
                />
                {errors.companyName && <p className="text-risk-red text-xs mt-1">{errors.companyName}</p>}
              </div>

              {/* Industry */}
              <div>
                <label className="block text-xs font-medium text-text-muted mb-1.5">Industria</label>
                <input
                  type="text"
                  maxLength={50}
                  value={form.industry}
                  onChange={(e) => setForm({ ...form, industry: e.target.value })}
                  className={`w-full bg-bg-primary border rounded-lg px-4 py-2.5 text-text-primary text-sm placeholder-text-muted/50 focus:outline-none focus:ring-2 focus:ring-cloud-blue/50 transition-all ${errors.industry ? 'border-risk-red/50' : 'border-bg-tertiary'}`}
                  placeholder="Sector empresarial"
                />
                {errors.industry && <p className="text-risk-red text-xs mt-1">{errors.industry}</p>}
              </div>

              {/* Company Size */}
              <div>
                <label className="block text-xs font-medium text-text-muted mb-1.5">Tamaño</label>
                <select
                  value={form.companySize}
                  onChange={(e) => setForm({ ...form, companySize: e.target.value as CompanySize })}
                  className="w-full bg-bg-primary border border-bg-tertiary rounded-lg px-4 py-2.5 text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-cloud-blue/50 transition-all"
                >
                  {companySizes.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>

              {/* Challenge Type */}
              <div>
                <label className="block text-xs font-medium text-text-muted mb-1.5">Tipo de desafío</label>
                <select
                  value={form.challengeType}
                  onChange={(e) => setForm({ ...form, challengeType: e.target.value as ChallengeType })}
                  className="w-full bg-bg-primary border border-bg-tertiary rounded-lg px-4 py-2.5 text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-cloud-blue/50 transition-all"
                >
                  {challengeTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </div>
            </div>

            {/* Description */}
            <div className="mb-5">
              <label className="block text-xs font-medium text-text-muted mb-1.5">Descripción del problema</label>
              <textarea
                maxLength={1000}
                rows={4}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className={`w-full bg-bg-primary border rounded-lg px-4 py-2.5 text-text-primary text-sm placeholder-text-muted/50 focus:outline-none focus:ring-2 focus:ring-cloud-blue/50 transition-all resize-none ${errors.description ? 'border-risk-red/50' : 'border-bg-tertiary'}`}
                placeholder="Describe el desafío empresarial que necesitas resolver..."
              />
              {errors.description && <p className="text-risk-red text-xs mt-1">{errors.description}</p>}
            </div>

            {/* Goal */}
            <div className="mb-8">
              <label className="block text-xs font-medium text-text-muted mb-1.5">Objetivo principal</label>
              <input
                type="text"
                maxLength={500}
                value={form.goal}
                onChange={(e) => setForm({ ...form, goal: e.target.value })}
                className={`w-full bg-bg-primary border rounded-lg px-4 py-2.5 text-text-primary text-sm placeholder-text-muted/50 focus:outline-none focus:ring-2 focus:ring-cloud-blue/50 transition-all ${errors.goal ? 'border-risk-red/50' : 'border-bg-tertiary'}`}
                placeholder="¿Qué resultado esperas lograr?"
              />
              {errors.goal && <p className="text-risk-red text-xs mt-1">{errors.goal}</p>}
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-cloud-blue hover:bg-cloud-blue-light text-white font-semibold rounded-xl shadow-lg shadow-cloud-blue/20 transition-colors duration-200"
            >
              <Send className="w-4 h-4" />
              Activar Board de Especialistas
            </motion.button>
          </motion.form>
        </div>
      </div>
    </div>
  );
}
