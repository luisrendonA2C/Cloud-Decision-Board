import { motion } from 'framer-motion';
import { Brain, Target, Map, Zap, ArrowRight } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';

const benefits = [
  { icon: Brain, title: 'Análisis multidisciplinar', description: '6 especialistas virtuales analizan tu desafío desde perspectivas complementarias.' },
  { icon: Target, title: 'Recomendación consensuada', description: 'Un motor de consenso consolida insights en una decisión estratégica unificada.' },
  { icon: Map, title: 'Roadmap accionable', description: 'Plan de implementación por fases con entregables, riesgos y dependencias claras.' },
];

export function LandingScreen() {
  const { goForward, markComplete } = useNavigation();

  const handleStart = () => {
    markComplete('landing');
    goForward();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg-primary via-bg-primary to-cloud-blue/5" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cloud-blue/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-tech-cyan/5 rounded-full blur-3xl animate-pulse delay-1000" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cloud-blue/10 border border-cloud-blue/20 text-cloud-blue text-sm font-medium mb-8"
        >
          <Zap className="w-3.5 h-3.5" />
          Powered by Multi-Agent AI
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary tracking-tight mb-4"
        >
          Cloud Decision Board
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-tech-cyan font-medium mb-6"
        >
          Virtual AWS Advisory Team
        </motion.p>

        {/* Main phrase */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg text-text-secondary max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Convierte desafíos empresariales en decisiones cloud estratégicas mediante un comité virtual de especialistas.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStart}
          className="inline-flex items-center gap-3 px-8 py-4 bg-cloud-blue hover:bg-cloud-blue-light text-white text-lg font-semibold rounded-xl shadow-lg shadow-cloud-blue/25 transition-colors duration-200"
        >
          Iniciar análisis
          <ArrowRight className="w-5 h-5" />
        </motion.button>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
        >
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
              className="bg-bg-secondary/60 backdrop-blur-sm border border-bg-tertiary/50 rounded-xl p-6 text-left hover:border-cloud-blue/30 transition-colors duration-300"
            >
              <benefit.icon className="w-8 h-8 text-tech-cyan mb-3" />
              <h3 className="text-text-primary font-semibold mb-2">{benefit.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
