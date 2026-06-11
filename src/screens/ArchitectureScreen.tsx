import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Monitor, Globe, Server, Brain, Users, Database, HardDrive, BarChart3 } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';

const tiers = [
  {
    label: 'Client Tier',
    color: '#3B82F6',
    items: [
      { icon: Monitor, name: 'User', sub: 'Browser' },
      { icon: Globe, name: 'Frontend Web', sub: 'React App' },
    ],
  },
  {
    label: 'Processing Tier',
    color: '#FF9900',
    items: [
      { icon: Server, name: 'API Gateway', sub: 'REST API' },
      { icon: Server, name: 'Lambda Coordinator', sub: 'Orchestrator' },
      { icon: Brain, name: 'Amazon Bedrock', sub: 'Foundation Models' },
      { icon: Users, name: 'Specialist Agents', sub: '6 AI Agents' },
      { icon: Server, name: 'Consensus Engine', sub: 'Decision Maker' },
    ],
  },
  {
    label: 'Data Tier',
    color: '#10B981',
    items: [
      { icon: Database, name: 'DynamoDB', sub: 'NoSQL Store' },
      { icon: HardDrive, name: 'S3 Reports', sub: 'Object Storage' },
      { icon: BarChart3, name: 'Dashboard', sub: 'QuickSight' },
    ],
  },
];

export function ArchitectureScreen() {
  const { markComplete, goForward } = useNavigation();

  useEffect(() => { markComplete('architecture'); }, [markComplete]);

  return (
    <div className="min-h-screen bg-bg-primary p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Arquitectura AWS Propuesta</h1>
          <p className="text-text-secondary">Componentes técnicos recomendados para la solución</p>
        </motion.div>

        <div className="space-y-6">
          {tiers.map((tier, tierIdx) => (
            <motion.div
              key={tier.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: tierIdx * 0.2 }}
              className="bg-bg-secondary/40 border border-bg-tertiary/30 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: tier.color }} />
                <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider">{tier.label}</h3>
              </div>
              <div className="flex flex-wrap gap-4 justify-center">
                {tier.items.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: tierIdx * 0.2 + i * 0.1 }}
                    className="flex flex-col items-center gap-2 bg-bg-primary border border-bg-tertiary/50 rounded-xl p-4 w-28"
                  >
                    <item.icon className="w-6 h-6" style={{ color: tier.color }} />
                    <span className="text-xs font-medium text-text-primary text-center">{item.name}</span>
                    <span className="text-[10px] text-text-muted text-center">{item.sub}</span>
                  </motion.div>
                ))}
              </div>
              {tierIdx < tiers.length - 1 && (
                <div className="flex justify-center mt-4">
                  <div className="w-px h-6 bg-bg-tertiary" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button onClick={() => goForward()} className="inline-flex items-center gap-2 px-6 py-3 bg-cloud-blue hover:bg-cloud-blue-light text-white font-semibold rounded-xl transition-colors">
            Ver roadmap de implementación <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
