import { type AgentDefinition } from '../types';

export const agents: AgentDefinition[] = [
  {
    id: 'cloud-architect',
    name: 'Cloud Architect',
    role: 'Arquitectura AWS',
    icon: 'Cloud',
    color: '#3B82F6',
    description: 'Analiza arquitectura AWS, escalabilidad, disponibilidad y servicios recomendados.',
  },
  {
    id: 'ai-specialist',
    name: 'AI Specialist',
    role: 'Inteligencia Artificial',
    icon: 'Brain',
    color: '#8B5CF6',
    description: 'Evalúa IA generativa, Amazon Bedrock, agentes inteligentes y modelos fundacionales.',
  },
  {
    id: 'automation',
    name: 'Automation Specialist',
    role: 'Automatización',
    icon: 'Cog',
    color: '#06B6D4',
    description: 'Detecta procesos repetitivos, workflows, RPA y quick wins de automatización.',
  },
  {
    id: 'security',
    name: 'Security Specialist',
    role: 'Seguridad',
    icon: 'Shield',
    color: '#EF4444',
    description: 'Analiza riesgos, permisos, datos sensibles, compliance y buenas prácticas.',
  },
  {
    id: 'finops',
    name: 'FinOps Specialist',
    role: 'Optimización de Costes',
    icon: 'DollarSign',
    color: '#F59E0B',
    description: 'Evalúa costes, eficiencia, ROI y optimización de recursos.',
  },
  {
    id: 'delivery',
    name: 'Delivery Manager',
    role: 'Gestión de Entrega',
    icon: 'Rocket',
    color: '#10B981',
    description: 'Convierte la recomendación en fases, roadmap, dependencias y plan ejecutable.',
  },
];
