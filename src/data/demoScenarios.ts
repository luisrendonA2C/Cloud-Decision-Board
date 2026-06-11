import { type ChallengeFormData, type DemoScenarioId } from '../types';

export interface DemoScenario {
  id: DemoScenarioId;
  title: string;
  subtitle: string;
  data: ChallengeFormData;
}

export const demoScenarios: DemoScenario[] = [
  {
    id: 'logistics-automation',
    title: 'Logística — Automatización',
    subtitle: 'Automatizar procesamiento de tickets, correos y clasificación documental',
    data: {
      companyName: 'TransLogix',
      industry: 'Logística y Transporte',
      companySize: '201-1000',
      challengeType: 'automation',
      description: 'Nuestra empresa gestiona más de 5.000 tickets de soporte mensuales, miles de correos de proveedores y documentación aduanera que se clasifica manualmente. Los tiempos de respuesta son elevados y el error humano genera retrasos en la cadena de suministro. Necesitamos automatizar el procesamiento, clasificación y enrutamiento inteligente de estos flujos de información.',
      goal: 'Reducir el tiempo de procesamiento de tickets en un 70% y eliminar la clasificación manual de documentos mediante IA y automatización.',
    },
  },
  {
    id: 'financial-genai',
    title: 'Financiera — IA Generativa',
    subtitle: 'IA generativa para soporte interno con controles de seguridad',
    data: {
      companyName: 'NovaBank',
      industry: 'Servicios Financieros',
      companySize: '1001-5000',
      challengeType: 'generative-ai',
      description: 'Queremos implementar un asistente de IA generativa para nuestros equipos internos (legal, compliance, operaciones) que pueda responder preguntas sobre políticas internas, regulaciones y procedimientos. El sistema debe tener controles de seguridad estrictos, auditoría de respuestas, y no debe exponer datos sensibles de clientes.',
      goal: 'Desplegar un asistente IA interno con Amazon Bedrock que cumpla regulaciones financieras (PCI-DSS, SOX) y reduzca consultas al equipo legal en un 50%.',
    },
  },
  {
    id: 'retail-modernization',
    title: 'Retail — Modernización',
    subtitle: 'Modernizar aplicación legacy y optimizar costes en AWS',
    data: {
      companyName: 'MegaShop',
      industry: 'Retail y eCommerce',
      companySize: '1001-5000',
      challengeType: 'modernization',
      description: 'Nuestra plataforma de e-commerce corre sobre un monolito Java desplegado en servidores on-premise. Durante Black Friday sufrimos caídas y los costes de infraestructura son impredecibles. Queremos migrar a AWS, descomponer en microservicios y optimizar costes con arquitectura serverless donde sea posible.',
      goal: 'Migrar la plataforma a AWS con arquitectura de microservicios, lograr 99.9% de disponibilidad en picos y reducir costes operativos en un 40%.',
    },
  },
];
