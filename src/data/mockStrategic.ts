import type { StrategicAlternative, DecisionMatrix, Tradeoff, BusinessImpact, ArchitectureComponentDetail } from '../types';

// ===== LOGISTICS SCENARIO =====
export const logisticsAlternatives: StrategicAlternative[] = [
  {
    id: 'quick-automation',
    name: 'Quick Automation Layer',
    description: 'Automatización basada en reglas con EventBridge y Lambda. Sin IA compleja. Cubre el 60% del volumen con lógica determinística.',
    estimatedCost: '€2.000-4.000/mes',
    deliveryTime: '4-6 semanas',
    riskLevel: 'Low',
    complexity: 3,
    scalability: 5,
    bestFor: 'Equipos que necesitan resultados inmediatos con mínima inversión',
    mainDrawback: 'No resuelve clasificación compleja ni documentos no estructurados',
  },
  {
    id: 'serverless-intelligent',
    name: 'Serverless Intelligent Ticketing',
    description: 'Plataforma serverless con Amazon Bedrock para clasificación inteligente, Textract para documentos y Step Functions para orquestación.',
    estimatedCost: '€3.000-6.000/mes',
    deliveryTime: '10-14 semanas',
    riskLevel: 'Medium',
    complexity: 6,
    scalability: 8,
    bestFor: 'Organizaciones que quieren automatizar el 95% del volumen con IA',
    mainDrawback: 'Requiere período de entrenamiento y tuning del modelo',
    recommended: true,
  },
  {
    id: 'full-ai-ops',
    name: 'Full AI Operations Platform',
    description: 'Plataforma completa con multi-model AI, analytics predictivo, auto-learning y orquestación avanzada con feedback loops.',
    estimatedCost: '€8.000-15.000/mes',
    deliveryTime: '20-28 semanas',
    riskLevel: 'High',
    complexity: 9,
    scalability: 10,
    bestFor: 'Empresas que buscan ventaja competitiva con IA como core del negocio',
    mainDrawback: 'Alto coste inicial, complejidad de mantenimiento y time-to-value largo',
  },
];

export const logisticsMatrix: DecisionMatrix = {
  criteria: ['Cost Efficiency', 'Implementation Speed', 'Risk Control', 'Scalability', 'Business Value', 'AWS Alignment'],
  scores: {
    'quick-automation': [9, 10, 9, 5, 5, 7],
    'serverless-intelligent': [7, 7, 7, 8, 9, 9],
    'full-ai-ops': [4, 3, 4, 10, 10, 8],
  },
  winner: 'serverless-intelligent',
  reasoning: 'La opción B ofrece el mejor equilibrio entre valor de negocio (automatización del 95%) y riesgo controlado. Supera a la opción A en escalabilidad y capacidad de procesamiento inteligente, mientras mantiene un time-to-value razonable frente a la opción C.',
};

export const logisticsTradeoffs: Tradeoff[] = [
  {
    id: 'serverless-vs-control',
    title: 'Serverless vs. Control operacional',
    perspective1: { agentId: 'cloud-architect', position: 'Serverless elimina overhead operacional y escala automáticamente. Lambda + Step Functions es el patrón ideal para este workload event-driven.' },
    perspective2: { agentId: 'security', position: 'Serverless es aceptable, pero requiere definir boundaries claros de IAM, cifrado de datos en tránsito y clasificación de información antes del deployment.' },
    resolution: 'Adoptar serverless con security guardrails predefinidos. IAM roles least-privilege por función, KMS para datos sensibles.',
  },
  {
    id: 'ai-vs-rules',
    title: 'IA generativa vs. Reglas determinísticas',
    perspective1: { agentId: 'ai-specialist', position: 'Bedrock con Claude puede clasificar con +95% de precisión y manejar documentos no estructurados que las reglas no pueden resolver.' },
    perspective2: { agentId: 'finops', position: 'El 60% del volumen es automatizable con reglas simples sin coste de inferencia. Reservar IA para el 40% complejo reduce costes un 70%.' },
    resolution: 'Arquitectura híbrida: reglas para casos simples (rápido, barato), Bedrock para clasificación compleja. Routing inteligente basado en confianza.',
  },
  {
    id: 'speed-vs-accuracy',
    title: 'Velocidad de entrega vs. Precisión del modelo',
    perspective1: { agentId: 'delivery', position: 'Un MVP con reglas en 4 semanas permite demostrar valor inmediato y obtener buy-in para la fase de IA.' },
    perspective2: { agentId: 'ai-specialist', position: 'Entrenar el modelo requiere dataset histórico curado. Lanzar sin IA pierde la oportunidad de aprendizaje temprano.' },
    resolution: 'Lanzar MVP con reglas + recolección de datos en paralelo. El dataset acumulado en fase 1 alimenta el modelo de fase 2.',
  },
  {
    id: 'cost-vs-capability',
    title: 'Optimización de costes vs. Capacidades avanzadas',
    perspective1: { agentId: 'finops', position: 'El coste de Bedrock inference puede escalar rápidamente si no se controla. €1.500/mes para 5K tickets es el baseline, pero picos pueden triplicarlo.' },
    perspective2: { agentId: 'automation', position: 'Las capacidades de Textract y Bedrock eliminan 12 FTEs de trabajo manual. El ROI es positivo incluso con costes de inference altos.' },
    resolution: 'Implementar budget alerts y throttling. Si el coste supera €6K/mes, redirigir volumen a reglas. Savings Commitments para workloads predecibles.',
  },
];

export const logisticsBusinessImpact: BusinessImpact = {
  currentPain: '5.000+ tickets mensuales procesados manualmente con tiempos de respuesta de 48-72h y tasa de error del 15% en clasificación documental',
  estimatedCostImpact: '€600K/año en personal dedicado a procesamiento manual',
  peopleAffected: '15 FTEs directos, 200+ empleados esperando resolución de tickets',
  urgency: 'High',
  riskLevel: 'Medium',
  expectedValue: 'Reducción del 70% en tiempo de procesamiento, eliminación de errores manuales',
  timeSaved: '~2.400 horas/mes',
  costReduction: '€564K/año (94%)',
  deliveryEffort: '10-14 semanas',
  confidence: 88,
};

// ===== FINANCIAL SCENARIO =====
export const financialAlternatives: StrategicAlternative[] = [
  {
    id: 'knowledge-chatbot',
    name: 'Knowledge Base Chatbot',
    description: 'Asistente conversacional simple conectado a documentos internos via RAG. Sin guardrails avanzados ni auditoría granular.',
    estimatedCost: '€3.000-5.000/mes',
    deliveryTime: '6-8 semanas',
    riskLevel: 'High',
    complexity: 4,
    scalability: 6,
    bestFor: 'Empresas no reguladas que necesitan un asistente rápido',
    mainDrawback: 'No cumple PCI-DSS ni SOX. Riesgo de exposición de datos sensibles sin guardrails.',
  },
  {
    id: 'regulated-ai-assistant',
    name: 'Regulated AI Assistant',
    description: 'Asistente IA con Bedrock Guardrails, auditoría inmutable, VPC aislada y controles ABAC. Diseñado para entornos financieros regulados.',
    estimatedCost: '€6.000-10.000/mes',
    deliveryTime: '14-18 semanas',
    riskLevel: 'Medium',
    complexity: 7,
    scalability: 8,
    bestFor: 'Instituciones financieras que requieren compliance y trazabilidad',
    mainDrawback: 'Timeline largo por governance obligatoria y shadow mode requerido',
    recommended: true,
  },
  {
    id: 'enterprise-ai-platform',
    name: 'Enterprise AI Knowledge Platform',
    description: 'Plataforma multi-tenant con multi-modelo, fine-tuning, evaluación continua, integración con GRC tools y compliance automatizado.',
    estimatedCost: '€15.000-25.000/mes',
    deliveryTime: '28-36 semanas',
    riskLevel: 'Medium',
    complexity: 9,
    scalability: 10,
    bestFor: 'Grandes instituciones financieras con múltiples líneas de negocio',
    mainDrawback: 'Inversión significativa y time-to-value de 9+ meses',
  },
];

export const financialMatrix: DecisionMatrix = {
  criteria: ['Cost Efficiency', 'Implementation Speed', 'Risk Control', 'Scalability', 'Business Value', 'AWS Alignment'],
  scores: {
    'knowledge-chatbot': [8, 9, 2, 6, 5, 6],
    'regulated-ai-assistant': [6, 5, 9, 8, 8, 9],
    'enterprise-ai-platform': [3, 2, 8, 10, 10, 8],
  },
  winner: 'regulated-ai-assistant',
  reasoning: 'En un entorno financiero regulado, el control de riesgo es el criterio dominante. La opción A es inaceptable por riesgo regulatorio. La opción B maximiza valor de negocio dentro de los constraints de compliance, con un timeline razonable. La opción C ofrece capacidades superiores pero su time-to-value no justifica la inversión en fase inicial.',
};

export const financialTradeoffs: Tradeoff[] = [
  {
    id: 'speed-vs-compliance',
    title: 'Velocidad de deployment vs. Compliance regulatorio',
    perspective1: { agentId: 'delivery', position: 'Un MVP funcional en 6 semanas permitiría demostrar valor al negocio y obtener budget para fases siguientes.' },
    perspective2: { agentId: 'security', position: 'IMPOSIBLE saltar shadow mode en entorno PCI-DSS. Un deployment sin validación de compliance expone a multas de millones y daño reputacional.' },
    resolution: 'Shadow mode NO es negociable. PoC con datos no-sensibles primero (4 sem), luego expansión con validación de compliance (12 sem).',
  },
  {
    id: 'openness-vs-control',
    title: 'Capacidad del modelo vs. Control de outputs',
    perspective1: { agentId: 'ai-specialist', position: 'Modelos más capaces (Claude 3.5 Sonnet) ofrecen mejor comprensión de documentos legales complejos y reducen alucinaciones.' },
    perspective2: { agentId: 'security', position: 'Mayor capacidad = mayor superficie de ataque. Guardrails deben filtrar TODA respuesta. Modelo más restringido puede ser más seguro.' },
    resolution: 'Usar Claude 3.5 con Bedrock Guardrails en modo estricto. Evaluación automática de outputs antes de delivery al usuario.',
  },
  {
    id: 'cost-vs-auditability',
    title: 'Eficiencia de costes vs. Auditoría completa',
    perspective1: { agentId: 'finops', position: 'Logging de cada interacción con metadata completa en S3 incrementa costes de storage un 40%. ¿Es necesario retener todo?' },
    perspective2: { agentId: 'security', position: 'Regulación SOX requiere retención de 7 años. Cada interacción con el modelo debe ser reproducible y auditable. No es opcional.' },
    resolution: 'S3 Intelligent-Tiering + Glacier para retención a largo plazo. Coste adicional de €200/mes justificado por compliance obligatorio.',
  },
];

export const financialBusinessImpact: BusinessImpact = {
  currentPain: 'Equipo legal responde ~200 consultas internas/semana con tiempo promedio de 3 días. Equipos operativos bloqueados esperando respuestas sobre procedimientos.',
  estimatedCostImpact: '€400K/año en tiempo de equipo legal + €150K/año en productividad perdida por esperas',
  peopleAffected: '8 personas en equipo legal, 500+ empleados que realizan consultas',
  urgency: 'High',
  riskLevel: 'High',
  expectedValue: 'Respuestas en segundos vs. días, reducción del 50% en carga del equipo legal',
  timeSaved: '~800 horas/mes en consultas rutinarias',
  costReduction: '€275K/año (50%)',
  deliveryEffort: '14-18 semanas',
  confidence: 84,
};

// ===== RETAIL SCENARIO =====
export const retailAlternatives: StrategicAlternative[] = [
  {
    id: 'lift-and-shift',
    name: 'Lift & Shift + Auto-Scaling',
    description: 'Migración directa del monolito a EC2 con Auto Scaling Groups y RDS. Sin refactoring. Resuelve el problema de capacidad inmediatamente.',
    estimatedCost: '€8.000-12.000/mes',
    deliveryTime: '4-6 semanas',
    riskLevel: 'Low',
    complexity: 3,
    scalability: 5,
    bestFor: 'Resolver el problema de Black Friday rápidamente sin cambiar la arquitectura',
    mainDrawback: 'Perpetúa la deuda técnica del monolito. Costes de EC2 son altos para siempre.',
  },
  {
    id: 'strangler-microservices',
    name: 'Strangler Fig → Microservices',
    description: 'Migración incremental del monolito a microservicios con ECS Fargate. Descomposición servicio a servicio sin big-bang.',
    estimatedCost: '€5.000-9.000/mes',
    deliveryTime: '20-28 semanas',
    riskLevel: 'Medium',
    complexity: 7,
    scalability: 9,
    bestFor: 'Equipos que quieren modernizar progresivamente manteniendo operación continua',
    mainDrawback: 'Timeline largo. Requiere expertise en containers y microservicios.',
    recommended: true,
  },
  {
    id: 'full-serverless',
    name: 'Full Serverless Rewrite',
    description: 'Reescritura completa en arquitectura serverless: Lambda, DynamoDB, API Gateway, CloudFront. Zero servers to manage.',
    estimatedCost: '€3.000-6.000/mes',
    deliveryTime: '32-40 semanas',
    riskLevel: 'High',
    complexity: 9,
    scalability: 10,
    bestFor: 'Startups o equipos dispuestos a invertir tiempo por costes operativos mínimos',
    mainDrawback: 'Reescritura total implica riesgo de funcionalidad perdida y bugs en producción',
  },
];

export const retailMatrix: DecisionMatrix = {
  criteria: ['Cost Efficiency', 'Implementation Speed', 'Risk Control', 'Scalability', 'Business Value', 'AWS Alignment'],
  scores: {
    'lift-and-shift': [4, 10, 9, 5, 4, 5],
    'strangler-microservices': [7, 5, 6, 9, 9, 9],
    'full-serverless': [9, 2, 3, 10, 8, 8],
  },
  winner: 'strangler-microservices',
  reasoning: 'La opción B equilibra riesgo y valor a largo plazo. Lift-and-shift (A) no resuelve la deuda técnica. Full serverless (C) es demasiado arriesgado para un e-commerce en producción con Black Friday a 6 meses. Strangler Fig permite migrar componente a componente, demostrando valor en cada sprint.',
};

export const retailTradeoffs: Tradeoff[] = [
  {
    id: 'speed-vs-modernization',
    title: 'Velocidad inmediata vs. Modernización real',
    perspective1: { agentId: 'delivery', position: 'Lift-and-shift en 4 semanas resuelve Black Friday. El negocio no puede esperar 6 meses para tener escalabilidad.' },
    perspective2: { agentId: 'cloud-architect', position: 'Lift-and-shift perpetúa el monolito. ECS Fargate con Strangler Fig permite escalar cada servicio independientemente y pagar menos a largo plazo.' },
    resolution: 'Lift-and-shift como Fase 0 (inmediata), seguido de Strangler Fig. Resuelve el problema urgente sin cerrar la puerta a modernización.',
  },
  {
    id: 'containers-vs-serverless',
    title: 'Containers (Fargate) vs. Serverless (Lambda)',
    perspective1: { agentId: 'cloud-architect', position: 'ECS Fargate ofrece compatibilidad con el código Java existente. Migración más natural desde el monolito sin reescritura.' },
    perspective2: { agentId: 'finops', position: 'Lambda es 60% más barato para workloads event-driven. El carrito de compras y checkout podrían ser Lambda con API Gateway.' },
    resolution: 'Híbrido: Fargate para servicios con estado y larga duración, Lambda para funciones event-driven y APIs de lectura.',
  },
  {
    id: 'security-debt',
    title: 'Migración rápida vs. Remediación de deuda de seguridad',
    perspective1: { agentId: 'delivery', position: 'Migrar primero, securizar después. El negocio necesita estar en AWS antes de Black Friday.' },
    perspective2: { agentId: 'security', position: 'Migrar vulnerabilidades a cloud las amplifica. WAF y Security Groups deben estar desde el día 1. Inspector debe escanear antes del go-live.' },
    resolution: 'Seguridad básica (WAF, SG, encryption) desde día 1. Pen-testing y remediación de deuda en fase paralela al Strangler Fig.',
  },
  {
    id: 'team-capacity',
    title: 'Ambición técnica vs. Capacidad del equipo',
    perspective1: { agentId: 'cloud-architect', position: 'Microservicios requieren un equipo con experiencia en containers, orquestación y observabilidad distribuida.' },
    perspective2: { agentId: 'delivery', position: 'El equipo actual conoce Java pero no Docker ni ECS. Se necesita formación paralela o contratar un partner AWS.' },
    resolution: 'Partner AWS para las primeras 8 semanas con transferencia de conocimiento. El equipo interno lidera a partir de la semana 10.',
  },
];

export const retailBusinessImpact: BusinessImpact = {
  currentPain: 'Caídas durante Black Friday (€2M revenue perdido el año pasado). Deployments manuales con 2h downtime cada 2 semanas. Costes on-premise impredecibles.',
  estimatedCostImpact: '€2M/año en revenue perdido por caídas + €800K/año en infraestructura sobredimensionada',
  peopleAffected: '12 desarrolladores, 3 ops, 500K usuarios finales durante picos',
  urgency: 'Critical',
  riskLevel: 'High',
  expectedValue: '99.9% disponibilidad, zero-downtime deployments, escalabilidad automática',
  timeSaved: '~400 horas/mes en operaciones manuales',
  costReduction: '€1.1M/año (40% infra + revenue recovery)',
  deliveryEffort: '20-28 semanas',
  confidence: 85,
};

// ===== ARCHITECTURE DETAILS (shared across scenarios) =====
export const architectureDetails: Record<string, ArchitectureComponentDetail> = {
  'API Gateway': {
    name: 'Amazon API Gateway',
    whySelected: 'Punto de entrada unificado para todas las APIs con throttling, caching y autenticación integrada.',
    benefits: ['Rate limiting automático', 'Integración nativa con Lambda', 'SSL/TLS sin configuración', 'Versionado de APIs'],
    risks: ['Límite de 29 segundos por request', 'Cold starts en integraciones Lambda', 'Costes por millón de requests en alto volumen'],
    alternatives: ['Application Load Balancer', 'CloudFront + Lambda@Edge', 'AppSync (para GraphQL)'],
  },
  'Lambda Coordinator': {
    name: 'AWS Lambda',
    whySelected: 'Ejecución serverless para lógica de orquestación sin servidores que administrar. Pago por uso.',
    benefits: ['Zero administración de servidores', 'Escala automáticamente de 0 a miles', 'Pago por milisegundo de ejecución', 'Integración nativa con 200+ servicios AWS'],
    risks: ['Cold starts (100-500ms)', 'Límite de 15 minutos por ejecución', 'Límite de 10GB de memoria', 'Debugging más complejo'],
    alternatives: ['ECS Fargate', 'EKS', 'EC2 Auto Scaling', 'Step Functions (para orquestación)'],
  },
  'Amazon Bedrock': {
    name: 'Amazon Bedrock',
    whySelected: 'Acceso gestionado a modelos fundacionales (Claude, Titan) sin infraestructura de ML.',
    benefits: ['Sin necesidad de training/hosting de modelos', 'Guardrails nativos para seguridad', 'Knowledge Bases para RAG', 'Pay-per-token sin commitment'],
    risks: ['Costes de inferencia pueden escalar', 'Dependencia de disponibilidad del servicio', 'Latencia de 1-5s por request', 'Gobernanza de prompts necesaria'],
    alternatives: ['Amazon SageMaker (modelos custom)', 'OpenAI API', 'Self-hosted LLMs en EC2/EKS', 'Rules-based automation (sin IA)'],
  },
  'DynamoDB': {
    name: 'Amazon DynamoDB',
    whySelected: 'Base de datos NoSQL serverless con latencia de milisegundos a cualquier escala.',
    benefits: ['Latencia < 10ms consistente', 'Escala automática sin límite práctico', 'Zero administración', 'Backup automático y point-in-time recovery'],
    risks: ['Modelo de datos rígido (diseñar acceso patterns upfront)', 'Costes en on-demand pueden ser altos', 'Queries complejas requieren GSI'],
    alternatives: ['Aurora PostgreSQL', 'ElastiCache Redis', 'DocumentDB', 'S3 + Athena (para analytics)'],
  },
  'S3 Reports': {
    name: 'Amazon S3',
    whySelected: 'Almacenamiento de objetos duradero (99.999999999%) para reportes, documentos y artifacts.',
    benefits: ['Durabilidad excepcional', 'Costes muy bajos ($0.023/GB)', 'Integración con todo el ecosistema AWS', 'Lifecycle policies para ahorro'],
    risks: ['No es base de datos (no soporta queries)', 'Eventual consistency en sobreescrituras', 'Costes de transfer out pueden sorprender'],
    alternatives: ['EFS (para sistema de archivos)', 'FSx', 'Glacier (para archivado largo plazo)'],
  },
  'Specialist Agents': {
    name: 'Specialist AI Agents',
    whySelected: 'Agentes especializados que procesan el desafío desde múltiples perspectivas usando prompts domain-specific.',
    benefits: ['Análisis multidimensional', 'Especialización por dominio', 'Procesamiento paralelo', 'Outputs estructurados y auditables'],
    risks: ['Consistencia entre agentes', 'Costes multiplicados por número de agentes', 'Latencia acumulada si es secuencial'],
    alternatives: ['Single-model con multi-prompt', 'Chain-of-thought en un solo agente', 'Human expert panel (no automatizado)'],
  },
  'Consensus Engine': {
    name: 'Consensus Engine',
    whySelected: 'Motor de síntesis que consolida las perspectivas de los 6 especialistas en una recomendación unificada.',
    benefits: ['Eliminación de bias individual', 'Trade-off analysis automático', 'Decisión justificada y trazable', 'Weighted scoring por expertise'],
    risks: ['Complejidad de agregación', 'Posibles contradicciones no resueltas', 'Dependencia de calidad de inputs'],
    alternatives: ['Voting system simple', 'Human moderator + AI support', 'Hierarchical aggregation'],
  },
  'Frontend Web': {
    name: 'React Frontend',
    whySelected: 'Single Page Application para experiencia interactiva con visualización de procesos multi-agente en real-time.',
    benefits: ['UX rica e interactiva', 'Visualización de procesos en real-time', 'Sin page reloads', 'Fácil de hostear en S3 + CloudFront'],
    risks: ['SEO limitado', 'Bundle size puede crecer', 'Requiere JavaScript habilitado'],
    alternatives: ['Next.js (SSR)', 'Astro (static)', 'Angular', 'Vue.js'],
  },
  'Dashboard': {
    name: 'Amazon QuickSight',
    whySelected: 'Business intelligence serverless para visualización de métricas y KPIs del sistema.',
    benefits: ['Serverless y pay-per-session', 'Dashboards interactivos', 'Integración con S3, DynamoDB, Athena', 'ML-powered insights'],
    risks: ['Curva de aprendizaje para autores', 'Personalización visual limitada', 'Costes por usuario/sesión'],
    alternatives: ['Grafana (open source)', 'Custom dashboards con Chart.js', 'Datadog', 'CloudWatch Dashboards'],
  },
  'User': {
    name: 'End User',
    whySelected: 'Consultores, arquitectos y equipos de preventa que inician análisis de desafíos empresariales.',
    benefits: ['Acceso inmediato sin instalación', 'Interfaz web estándar', 'Compatible con cualquier dispositivo desktop'],
    risks: ['Requiere conectividad', 'Experiencia depende del navegador'],
    alternatives: ['Desktop app', 'CLI tool', 'API directa'],
  },
};
