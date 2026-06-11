import { type AgentReview, type ConsensusDecision, type RoadmapPhase, type ExecutiveSummary, type FeedMessage, type MockResults, type ChallengeType } from '../types';
import {
  logisticsAlternatives, logisticsMatrix, logisticsTradeoffs, logisticsBusinessImpact,
  financialAlternatives, financialMatrix, financialTradeoffs, financialBusinessImpact,
  retailAlternatives, retailMatrix, retailTradeoffs, retailBusinessImpact,
  architectureDetails,
} from './mockStrategic';
import {
  logisticsWellArchitected, logisticsFutureProjection, logisticsCostValueMap, logisticsWarRoom,
  financialWellArchitected, financialFutureProjection, financialCostValueMap, financialWarRoom,
  retailWellArchitected, retailFutureProjection, retailCostValueMap, retailWarRoom,
} from './mockAdvanced';

// ===== LOGISTICS - AUTOMATION SCENARIO =====
const logisticsReviews: AgentReview[] = [
  {
    agentId: 'cloud-architect',
    diagnosis: 'La infraestructura actual no soporta procesamiento asíncrono a escala. Los tickets y correos se procesan secuencialmente, generando cuellos de botella. Se necesita una arquitectura event-driven con colas de mensajes y procesamiento paralelo.',
    recommendation: 'Implementar arquitectura serverless con Amazon SQS para colas de tickets, AWS Lambda para procesamiento y Amazon S3 para almacenamiento de documentos. Usar Step Functions para orquestar workflows de clasificación.',
    risk: 'Medium',
    priority: 'High',
    confidence: 92,
  },
  {
    agentId: 'ai-specialist',
    diagnosis: 'La clasificación manual de documentos y correos es un caso ideal para IA. Los modelos de NLP pueden categorizar con +95% de precisión tras entrenamiento con datos históricos. Amazon Bedrock con Claude puede extraer información estructurada de documentos no estructurados.',
    recommendation: 'Desplegar Amazon Bedrock con Claude para clasificación de documentos y extracción de entidades. Usar Amazon Comprehend para análisis de sentimiento en tickets. Implementar RAG con Knowledge Bases para respuestas automáticas basadas en histórico.',
    risk: 'Low',
    priority: 'Critical',
    confidence: 88,
  },
  {
    agentId: 'automation',
    diagnosis: 'Se identifican 3 quick wins inmediatos: enrutamiento de tickets por reglas, clasificación de correos por remitente/asunto, y extracción de datos de documentos aduaneros con templates. El 60% del volumen actual es automatizable sin IA compleja.',
    recommendation: 'Fase 1: Automatizar enrutamiento con Amazon EventBridge Rules. Fase 2: Implementar Amazon Textract para documentos aduaneros. Fase 3: Workflows con Step Functions para procesamiento end-to-end. Quick win: respuestas automáticas a tickets frecuentes.',
    risk: 'Low',
    priority: 'Critical',
    confidence: 95,
  },
  {
    agentId: 'security',
    diagnosis: 'Los correos de proveedores pueden contener información sensible (contratos, precios, datos personales). La clasificación automática debe cumplir GDPR. El acceso a documentos aduaneros requiere trazabilidad completa.',
    recommendation: 'Implementar Amazon Macie para detectar PII en documentos. Cifrado con KMS para datos en reposo y tránsito. IAM roles granulares para cada función Lambda. CloudTrail para auditoría completa del pipeline de procesamiento.',
    risk: 'Medium',
    priority: 'High',
    confidence: 90,
  },
  {
    agentId: 'finops',
    diagnosis: 'El coste actual de procesamiento manual (15 FTEs dedicados) es de ~€600K/año. Una solución serverless con pago por uso reduciría costes operativos significativamente. El ROI estimado es positivo en 4 meses.',
    recommendation: 'Arquitectura serverless pay-per-use: Lambda (~€200/mes para 5K tickets), Bedrock (~€1.500/mes para clasificación), S3 + DynamoDB (~€100/mes). Coste total estimado: €3.000/mes vs €50.000/mes actual. Savings Commitments para workloads predecibles.',
    risk: 'Low',
    priority: 'High',
    confidence: 87,
  },
  {
    agentId: 'delivery',
    diagnosis: 'El proyecto puede dividirse en 3 releases incrementales de 4 semanas cada una. El equipo necesita formación en servicios serverless. La migración de datos históricos es el path más largo.',
    recommendation: 'Sprint 1-2: MVP de clasificación de tickets con reglas + Bedrock. Sprint 3-4: Pipeline de documentos con Textract. Sprint 5-6: Integración end-to-end con dashboards. Parallel: formación del equipo en AWS serverless.',
    risk: 'Medium',
    priority: 'High',
    confidence: 85,
  },
];

const logisticsConsensus: ConsensusDecision = {
  recommendation: 'Implementar una plataforma de procesamiento inteligente de documentos basada en arquitectura serverless AWS, combinando Amazon Bedrock para clasificación con IA, Step Functions para orquestación de workflows, y Textract para extracción de datos estructurados. El enfoque prioriza quick wins de automatización basada en reglas seguidos de capacidades avanzadas de IA generativa.',
  scores: { impact: 9, complexity: 5, risk: 3, priority: 9 },
  justification: 'El board alcanza consenso en que la automatización del procesamiento de tickets y documentos es un caso de uso maduro con ROI demostrado. La arquitectura serverless minimiza riesgo operativo. El AI Specialist y Automation Specialist coinciden en que el 60% del volumen es automatizable con reglas simples (quick win inmediato), mientras Bedrock aporta el 35% restante de clasificación compleja. Security valida que el enfoque cumple GDPR con las medidas propuestas. FinOps confirma ROI positivo en 4 meses con ahorro del 94% en costes operativos.',
  recommendedOptionId: 'serverless-intelligent',
  whyThisOption: 'Maximiza automatización (95% del volumen) con complejidad controlada. Quick wins inmediatos con reglas + IA para casos complejos ofrece el mejor balance tiempo-valor.',
  keyTradeoffs: ['Serverless reduce control pero elimina overhead operacional', 'IA generativa es más cara pero resuelve el 40% que las reglas no pueden', 'MVP rápido con reglas vs. inversión en modelo de IA desde el inicio'],
  expectedBusinessImpact: 'Reducción del 70% en tiempo de procesamiento, 94% ahorro en costes operativos (€564K/año), eliminación de errores de clasificación manual.',
  mainRisk: 'Precisión del modelo de IA puede requerir 2-3 iteraciones de tuning antes de alcanzar >95% accuracy.',
  nextDecisionRequired: 'Seleccionar dataset de entrenamiento y definir taxonomía de clasificación con el equipo operativo.',
};

const logisticsRoadmap: RoadmapPhase[] = [
  { name: 'Discovery', objective: 'Mapear flujos de tickets y documentos actuales, definir taxonomía de clasificación', deliverables: ['Mapa de procesos AS-IS', 'Taxonomía de categorías', 'Dataset de entrenamiento'], risks: ['Datos históricos incompletos'], duration: '2 semanas' },
  { name: 'MVP', objective: 'Automatizar enrutamiento de tickets por reglas y clasificación básica', deliverables: ['Pipeline EventBridge + Lambda', 'Dashboard de métricas', 'API de clasificación'], risks: ['Integración con sistema de tickets actual'], duration: '4 semanas' },
  { name: 'AI/AWS Integration', objective: 'Implementar clasificación con Bedrock y extracción con Textract', deliverables: ['Modelo Bedrock fine-tuned', 'Pipeline Textract para aduanas', 'Knowledge Base RAG'], risks: ['Precisión del modelo < 90%'], duration: '4 semanas' },
  { name: 'Security & FinOps', objective: 'Hardening de seguridad y optimización de costes', deliverables: ['Cifrado KMS end-to-end', 'Alertas de costes', 'Auditoría CloudTrail'], risks: ['Compliance GDPR gaps'], duration: '2 semanas' },
  { name: 'Production', objective: 'Go-live con monitoreo y mejora continua', deliverables: ['Deployment producción', 'Runbooks operativos', 'SLA definidos'], risks: ['Resistencia al cambio del equipo'], duration: '2 semanas' },
];

const logisticsSummary: ExecutiveSummary = {
  problem: 'TransLogix procesa manualmente más de 5.000 tickets mensuales y miles de documentos aduaneros, generando tiempos de respuesta elevados, errores humanos y costes operativos de €600K/año en personal dedicado.',
  recommendation: 'Implementar plataforma de procesamiento inteligente con AWS serverless + Amazon Bedrock, automatizando el 95% del volumen actual con ROI positivo en 4 meses.',
  architectureOverview: 'Arquitectura event-driven: SQS → Lambda → Bedrock/Textract → DynamoDB, orquestada con Step Functions y monitorizada con CloudWatch. Dashboard con QuickSight.',
  impact: 'Reducción del 70% en tiempo de procesamiento, 94% ahorro en costes operativos, eliminación de errores de clasificación manual, escalabilidad automática en picos.',
  risks: 'Precisión inicial del modelo puede requerir iteración. Integración con sistemas legacy de ticketing. Gestión del cambio con equipo operativo.',
  nextSteps: ['Workshop de discovery con equipo operativo', 'PoC de clasificación con Bedrock (2 semanas)', 'Definición de KPIs y baseline actual', 'Contratación de partner AWS especializado'],
};

const logisticsMessages: FeedMessage[] = [
  { agentId: 'cloud-architect', text: 'Evaluando patrón event-driven para 5K tickets/mes...', timestamp: 1000 },
  { agentId: 'ai-specialist', text: 'Analizando viabilidad de Bedrock para clasificación NLP...', timestamp: 2200 },
  { agentId: 'automation', text: 'Identificados 3 quick wins de automatización inmediata.', timestamp: 3200 },
  { agentId: 'cloud-architect', text: 'Recomendado: SQS + Lambda + Step Functions.', timestamp: 4000 },
  { agentId: 'security', text: 'Revisando exposición de datos sensibles en correos...', timestamp: 4800 },
  { agentId: 'ai-specialist', text: 'Detectada oportunidad: RAG con Knowledge Bases.', timestamp: 5500 },
  { agentId: 'finops', text: 'Calculando ROI: ahorro del 94% vs procesamiento manual.', timestamp: 6200 },
  { agentId: 'automation', text: 'Textract ideal para documentos aduaneros estructurados.', timestamp: 7000 },
  { agentId: 'security', text: 'Macie + KMS cubre requisitos GDPR.', timestamp: 7600 },
  { agentId: 'delivery', text: 'Construyendo roadmap: 3 releases de 4 semanas.', timestamp: 8200 },
  { agentId: 'finops', text: 'Coste estimado: €3K/mes serverless vs €50K/mes actual.', timestamp: 9000 },
  { agentId: 'delivery', text: 'MVP entregable en 6 semanas con quick wins inmediatos.', timestamp: 9800 },
];

// ===== FINANCIAL - GENAI SCENARIO =====
const financialReviews: AgentReview[] = [
  {
    agentId: 'cloud-architect',
    diagnosis: 'Se requiere una arquitectura multi-capa con aislamiento estricto de datos. El asistente IA debe funcionar en una VPC privada sin acceso a internet directo. Los datos de entrenamiento deben residir en la misma región por compliance.',
    recommendation: 'Arquitectura con Amazon Bedrock en VPC privada, API Gateway con WAF para control de acceso, Lambda para orquestación de consultas. PrivateLink para conectividad sin internet. Multi-AZ para alta disponibilidad.',
    risk: 'Medium',
    priority: 'High',
    confidence: 91,
  },
  {
    agentId: 'ai-specialist',
    diagnosis: 'Amazon Bedrock con Claude es ideal para este caso: comprensión de documentos legales, respuestas contextuales y control de alucinaciones. RAG con Knowledge Bases permite anclar respuestas a documentación oficial aprobada.',
    recommendation: 'Implementar RAG con Bedrock Knowledge Bases conectado a repositorios de políticas internas. Usar guardrails de Bedrock para filtrar respuestas no conformes. Implementar evaluación automática de calidad de respuestas con scoring.',
    risk: 'Medium',
    priority: 'Critical',
    confidence: 86,
  },
  {
    agentId: 'automation',
    diagnosis: 'El flujo de consultas al equipo legal puede automatizarse: 70% son preguntas recurrentes sobre procedimientos estándar. Un sistema de triaje automático puede resolver el primer nivel sin intervención humana.',
    recommendation: 'Workflow de triaje: consulta → clasificación automática → respuesta RAG si confianza > 85% → escalado a humano si < 85%. Integración con Slack/Teams para acceso natural. Dashboard de métricas de resolución.',
    risk: 'Low',
    priority: 'High',
    confidence: 88,
  },
  {
    agentId: 'security',
    diagnosis: 'Riesgo ALTO: datos financieros regulados (PCI-DSS, SOX). El modelo no debe memorizar ni exponer datos de clientes. Se requiere auditoría completa de todas las interacciones, retención regulatoria, y controles de acceso por rol.',
    recommendation: 'Implementar: 1) Bedrock Guardrails para filtrar PII/datos financieros en respuestas. 2) CloudTrail + S3 para log inmutable de interacciones. 3) IAM con Attribute-Based Access Control. 4) Revisión trimestral de outputs. 5) Data Loss Prevention con Macie.',
    risk: 'High',
    priority: 'Critical',
    confidence: 94,
  },
  {
    agentId: 'finops',
    diagnosis: 'Bedrock tiene pricing por token procesado. Con ~2.000 consultas/día estimadas y documentos de 5-10 páginas como contexto, el coste mensual proyectado es manejable. El ahorro en horas de equipo legal justifica ampliamente la inversión.',
    recommendation: 'Coste estimado Bedrock: €4.000-6.000/mes para 2K consultas/día con RAG. Ahorro proyectado: reducción del 50% de carga legal (2 FTEs = €200K/año). ROI positivo en 2 meses. Usar Provisioned Throughput si volumen es predecible.',
    risk: 'Low',
    priority: 'Medium',
    confidence: 83,
  },
  {
    agentId: 'delivery',
    diagnosis: 'Proyecto regulado requiere governance estricta: aprobaciones de compliance en cada fase, UAT con equipo legal, y periodo de shadow mode antes de go-live. Timeline realista: 12-16 semanas.',
    recommendation: 'Fase 1: PoC con subset de políticas no sensibles (4 sem). Fase 2: Expansión con guardrails y auditoría (4 sem). Fase 3: Shadow mode con equipo legal validando (4 sem). Fase 4: Go-live progresivo por departamento (4 sem).',
    risk: 'Medium',
    priority: 'High',
    confidence: 82,
  },
];

const financialConsensus: ConsensusDecision = {
  recommendation: 'Desplegar un asistente IA interno basado en Amazon Bedrock con arquitectura RAG, anclado a documentación oficial aprobada, con guardrails de seguridad estrictos y auditoría completa de interacciones. El enfoque prioriza seguridad y compliance sobre velocidad de implementación, con un modelo de deployment progresivo por departamentos.',
  scores: { impact: 8, complexity: 7, risk: 5, priority: 8 },
  justification: 'El board identifica alto valor de negocio con riesgo regulatorio que requiere mitigación explícita. Security Specialist marca riesgo ALTO que condiciona toda la arquitectura hacia aislamiento y auditoría. AI Specialist confirma viabilidad técnica con Bedrock + RAG. El consenso es implementar con governance estricta: shadow mode obligatorio, guardrails de Bedrock, y logs inmutables. FinOps valida ROI positivo en 2 meses pese al overhead de seguridad. Delivery establece timeline conservador de 16 semanas por requisitos de compliance.',
  recommendedOptionId: 'regulated-ai-assistant',
  whyThisOption: 'Es la única opción que cumple requisitos regulatorios (PCI-DSS, SOX) mientras entrega valor de negocio significativo. La opción simple no cumple compliance; la enterprise es overkill para fase inicial.',
  keyTradeoffs: ['Shadow mode obligatorio alarga el timeline pero es regulatoriamente necesario', 'Guardrails estrictos limitan la libertad del modelo pero protegen datos sensibles', 'Auditoría completa incrementa costes pero es requisito legal no-negociable'],
  expectedBusinessImpact: 'Reducción del 50% en carga del equipo legal, respuestas en segundos vs. días, trazabilidad completa para auditorías regulatorias.',
  mainRisk: 'Alucinaciones del modelo en temas regulatorios pueden generar respuestas incorrectas sobre compliance.',
  nextDecisionRequired: 'Reunión con CISO para aprobar el scope de datos accesibles por el modelo y definir política de retención.',
};

const financialRoadmap: RoadmapPhase[] = [
  { name: 'Discovery', objective: 'Auditoría de políticas internas y definición de scope de conocimiento del asistente', deliverables: ['Catálogo de documentos fuente', 'Matriz de permisos por rol', 'Criterios de evaluación de calidad'], risks: ['Documentación interna desactualizada'], duration: '3 semanas' },
  { name: 'MVP', objective: 'PoC con subset no-sensible de políticas internas', deliverables: ['Knowledge Base con 50 documentos', 'API de consulta con autenticación', 'Interfaz Slack básica'], risks: ['Calidad de respuestas insuficiente'], duration: '4 semanas' },
  { name: 'AI/AWS Integration', objective: 'Expansión completa con guardrails y RAG avanzado', deliverables: ['Bedrock Guardrails configurados', 'Knowledge Base completa', 'Sistema de feedback y scoring'], risks: ['Alucinaciones en temas regulatorios'], duration: '4 semanas' },
  { name: 'Security & FinOps', objective: 'Hardening regulatorio y optimización', deliverables: ['Auditoría PCI-DSS completada', 'Logs inmutables en S3 Glacier', 'Dashboard de costes por departamento'], risks: ['Gaps en compliance SOX'], duration: '3 semanas' },
  { name: 'Production', objective: 'Shadow mode, validación legal y go-live progresivo', deliverables: ['4 semanas de shadow mode validado', 'Aprobación de compliance', 'Rollout por departamentos'], risks: ['Resistencia de equipo legal', 'False negatives en guardrails'], duration: '4 semanas' },
];

const financialSummary: ExecutiveSummary = {
  problem: 'NovaBank necesita un asistente IA para consultas internas sobre políticas, regulaciones y procedimientos, reduciendo la carga del equipo legal en un 50%, pero con controles estrictos de seguridad y cumplimiento de PCI-DSS y SOX.',
  recommendation: 'Implementar asistente RAG con Amazon Bedrock, Guardrails de seguridad, auditoría inmutable y deployment progresivo con shadow mode previo al go-live.',
  architectureOverview: 'VPC privada con Bedrock + Knowledge Bases, API Gateway con WAF, Lambda orquestador, CloudTrail para auditoría, Macie para DLP. Sin acceso a internet desde la capa de IA.',
  impact: 'Reducción del 50% de consultas al equipo legal (~€200K/año ahorro), respuestas en segundos vs días, trazabilidad completa para auditorías regulatorias.',
  risks: 'Riesgo regulatorio requiere validación exhaustiva. Alucinaciones del modelo en temas de compliance. Dependencia de calidad de documentación fuente. Timeline de 16 semanas por governance.',
  nextSteps: ['Reunión con CISO y equipo de compliance', 'Selección de documentos para PoC inicial', 'Definición de métricas de calidad de respuesta', 'Evaluación de Bedrock Guardrails con casos de prueba sensibles'],
};

const financialMessages: FeedMessage[] = [
  { agentId: 'cloud-architect', text: 'Diseñando VPC privada para aislamiento de datos...', timestamp: 1000 },
  { agentId: 'security', text: 'ALERTA: Datos regulados PCI-DSS y SOX detectados.', timestamp: 2000 },
  { agentId: 'ai-specialist', text: 'Evaluando Bedrock + RAG para consultas legales...', timestamp: 3000 },
  { agentId: 'security', text: 'Requerido: Guardrails + auditoría inmutable obligatoria.', timestamp: 3800 },
  { agentId: 'automation', text: 'Triaje automático viable: 70% consultas recurrentes.', timestamp: 4600 },
  { agentId: 'cloud-architect', text: 'PrivateLink configurado. Zero internet exposure.', timestamp: 5400 },
  { agentId: 'ai-specialist', text: 'Knowledge Bases ancla respuestas a docs aprobados.', timestamp: 6200 },
  { agentId: 'finops', text: 'ROI positivo en 2 meses: €6K/mes vs €17K/mes legal.', timestamp: 7000 },
  { agentId: 'security', text: 'Macie + KMS + ABAC cubren requisitos regulatorios.', timestamp: 7800 },
  { agentId: 'delivery', text: 'Timeline: 16 semanas con shadow mode obligatorio.', timestamp: 8600 },
  { agentId: 'finops', text: 'Provisioned Throughput recomendado para volumen estable.', timestamp: 9200 },
  { agentId: 'delivery', text: 'Go-live progresivo: operaciones → compliance → legal.', timestamp: 9800 },
];

// ===== RETAIL - MODERNIZATION SCENARIO =====
const retailReviews: AgentReview[] = [
  {
    agentId: 'cloud-architect',
    diagnosis: 'El monolito Java on-premise es el principal cuello de botella. La arquitectura acoplada impide escalar componentes independientemente. Durante picos (Black Friday), todo el sistema sufre porque un solo componente saturado afecta al resto.',
    recommendation: 'Migración Lift-and-Shift inicial a EC2 para reducir riesgo, seguida de descomposición en microservicios con ECS Fargate. API Gateway como facade. RDS Aurora para base de datos con read replicas. CloudFront + S3 para assets estáticos.',
    risk: 'High',
    priority: 'Critical',
    confidence: 89,
  },
  {
    agentId: 'ai-specialist',
    diagnosis: 'Oportunidades de IA en retail: recomendaciones personalizadas con Amazon Personalize, búsqueda inteligente con OpenSearch + embeddings, y chatbot de atención al cliente con Bedrock. Sin embargo, no es prioridad en fase inicial de migración.',
    recommendation: 'Fase posterior a migración: implementar Amazon Personalize para recomendaciones (+15% conversión). Bedrock para descripción automática de productos. OpenSearch con embeddings para búsqueda semántica. Prioridad: después de estabilizar la plataforma.',
    risk: 'Low',
    priority: 'Medium',
    confidence: 80,
  },
  {
    agentId: 'automation',
    diagnosis: 'CI/CD inexistente: deployments manuales cada 2 semanas con downtime. Testing manual. No hay infrastructure as code. Automatizar el pipeline de delivery es crítico para la velocidad de iteración post-migración.',
    recommendation: 'Implementar: CodePipeline + CodeBuild para CI/CD. CDK o Terraform para IaC. Blue/green deployments con ALB para zero-downtime. Automatizar testing con pipeline: unit → integration → load testing previo a Black Friday.',
    risk: 'Medium',
    priority: 'High',
    confidence: 91,
  },
  {
    agentId: 'security',
    diagnosis: 'La aplicación legacy probablemente tiene deuda de seguridad acumulada: dependencias desactualizadas, posibles vulnerabilidades OWASP, y falta de segmentación de red. La migración es oportunidad para remediar.',
    recommendation: 'Implementar WAF en CloudFront/ALB. Security Groups granulares para cada microservicio. Secrets Manager para credenciales. Inspector para escaneo de vulnerabilidades. GuardDuty para detección de amenazas. Penetration testing pre-go-live.',
    risk: 'High',
    priority: 'High',
    confidence: 87,
  },
  {
    agentId: 'finops',
    diagnosis: 'Costes on-premise actuales son fijos e ineficientes: se paga capacidad para picos todo el año. AWS permite auto-scaling que reduce costes un 40-60% en periodos normales, pagando pico solo cuando ocurre.',
    recommendation: 'Rightsizing inicial con Compute Optimizer. Auto Scaling Groups para EC2/Fargate. Spot Instances para workloads tolerantes. Reserved Instances para baseline. Savings Plans para compute predecible. Budget alerts y anomaly detection.',
    risk: 'Low',
    priority: 'High',
    confidence: 88,
  },
  {
    agentId: 'delivery',
    diagnosis: 'Migración de monolito a microservicios es un proyecto de 6-9 meses. Requiere estrategia strangler fig para migrar componente a componente sin big bang. El equipo necesita upskilling en containers y AWS.',
    recommendation: 'Estrategia Strangler Fig: 1) Lift-and-shift a EC2 (4 sem). 2) Extraer servicio de pagos como primer microservicio (4 sem). 3) Catálogo y búsqueda (4 sem). 4) Checkout y carrito (4 sem). 5) Preparación Black Friday con load testing (4 sem).',
    risk: 'High',
    priority: 'Critical',
    confidence: 84,
  },
];

const retailConsensus: ConsensusDecision = {
  recommendation: 'Ejecutar una migración por fases usando el patrón Strangler Fig: lift-and-shift inmediato a EC2 para eliminar riesgo on-premise, seguido de descomposición incremental en microservicios con ECS Fargate. Priorizar estabilidad y auto-scaling para Black Friday antes de features avanzadas de IA. Implementar CI/CD desde el día 1 para acelerar iteración.',
  scores: { impact: 9, complexity: 8, risk: 6, priority: 10 },
  justification: 'El board considera este proyecto de alta prioridad por el riesgo de negocio (caídas en Black Friday = pérdida directa de revenue). Cloud Architect y Delivery coinciden en Strangler Fig como approach de menor riesgo. Security marca deuda técnica significativa que la migración debe resolver. FinOps confirma 40% ahorro con auto-scaling. AI Specialist acepta que IA es fase posterior. El consenso prioriza: estabilidad → escalabilidad → optimización → features avanzadas.',
  recommendedOptionId: 'strangler-microservices',
  whyThisOption: 'Equilibra modernización real con riesgo controlado. Lift-and-shift no resuelve deuda técnica. Reescritura total es demasiado arriesgado con Black Friday a 6 meses. Strangler Fig migra servicio a servicio.',
  keyTradeoffs: ['Lift-and-shift rápido vs. modernización real con microservicios', 'Fargate (compatibilidad Java) vs. Lambda (menor coste)', 'Migración primero vs. securización primero'],
  expectedBusinessImpact: '99.9% disponibilidad (vs caídas actuales), 40% ahorro en costes anuales (€1.1M), deployments diarios sin downtime.',
  mainRisk: 'Complejidad de desacoplar dependencias ocultas del monolito puede extender el timeline 30-50%.',
  nextDecisionRequired: 'Decidir si Black Friday es hard deadline (requiere Lift-and-shift como fase 0) o si se puede aceptar disponibilidad parcial este año.',
};

const retailRoadmap: RoadmapPhase[] = [
  { name: 'Discovery', objective: 'Auditoría del monolito, mapa de dependencias y plan de descomposición', deliverables: ['Mapa de componentes del monolito', 'Plan de migración por servicio', 'Assessment de seguridad'], risks: ['Dependencias ocultas entre módulos'], duration: '3 semanas' },
  { name: 'MVP', objective: 'Lift-and-shift a EC2 + primer microservicio extraído', deliverables: ['Monolito en EC2 con Auto Scaling', 'Servicio de pagos independiente en Fargate', 'CI/CD pipeline operativo'], risks: ['Performance degradation post-migración'], duration: '6 semanas' },
  { name: 'AI/AWS Integration', objective: 'Descomposición de catálogo, búsqueda y checkout + IA básica', deliverables: ['3 microservicios adicionales en Fargate', 'OpenSearch para búsqueda', 'Amazon Personalize PoC'], risks: ['Complejidad de datos distribuidos'], duration: '8 semanas' },
  { name: 'Security & FinOps', objective: 'Hardening completo y optimización de costes para Black Friday', deliverables: ['WAF + GuardDuty configurados', 'Penetration testing completado', 'Auto-scaling policies optimizadas'], risks: ['Vulnerabilidades heredadas del legacy'], duration: '4 semanas' },
  { name: 'Production', objective: 'Load testing Black Friday y go-live completo', deliverables: ['Load test exitoso (10x tráfico normal)', 'Runbooks de incidentes', 'SLA 99.9% validado'], risks: ['Performance under extreme load'], duration: '3 semanas' },
];

const retailSummary: ExecutiveSummary = {
  problem: 'MegaShop opera un monolito Java on-premise que sufre caídas durante Black Friday, con costes de infraestructura impredecibles y deployments manuales cada 2 semanas con downtime.',
  recommendation: 'Migración Strangler Fig a AWS con microservicios en ECS Fargate, auto-scaling para picos, CI/CD automatizado y hardening de seguridad. IA como fase posterior tras estabilización.',
  architectureOverview: 'CloudFront → ALB → ECS Fargate (microservicios) → Aurora PostgreSQL con read replicas. API Gateway para integraciones. CodePipeline para CI/CD. Auto Scaling policies para Black Friday.',
  impact: 'Disponibilidad 99.9% (vs caídas actuales), 40% ahorro en costes anuales, deployments diarios sin downtime, escalabilidad automática para 10x tráfico en picos.',
  risks: 'Complejidad de migración del monolito (6-9 meses). Dependencias ocultas entre módulos. Deuda de seguridad heredada. Necesidad de upskilling del equipo en AWS/containers.',
  nextSteps: ['Workshop de architecture review con equipo de desarrollo', 'PoC de containerización del módulo de pagos', 'Benchmark de performance del monolito actual (baseline)', 'Planificación de calendario vs Black Friday'],
};

const retailMessages: FeedMessage[] = [
  { agentId: 'cloud-architect', text: 'Analizando monolito Java: alto acoplamiento detectado.', timestamp: 1000 },
  { agentId: 'automation', text: 'CI/CD inexistente. Deployments manuales con downtime.', timestamp: 2000 },
  { agentId: 'security', text: 'Deuda de seguridad significativa en aplicación legacy.', timestamp: 3000 },
  { agentId: 'cloud-architect', text: 'Recomendado: Strangler Fig pattern para migración.', timestamp: 3800 },
  { agentId: 'finops', text: 'Auto-scaling puede ahorrar 40% vs capacidad fija actual.', timestamp: 4600 },
  { agentId: 'delivery', text: 'Timeline realista: 6-9 meses para migración completa.', timestamp: 5400 },
  { agentId: 'ai-specialist', text: 'IA (Personalize) viable post-migración. No prioritario.', timestamp: 6200 },
  { agentId: 'automation', text: 'CI/CD con CodePipeline: blue/green zero-downtime.', timestamp: 7000 },
  { agentId: 'security', text: 'WAF + GuardDuty + Inspector cubren gaps de seguridad.', timestamp: 7800 },
  { agentId: 'finops', text: 'Spot + Reserved mix óptimo para Black Friday scaling.', timestamp: 8600 },
  { agentId: 'cloud-architect', text: 'ECS Fargate permite escalar cada servicio independiente.', timestamp: 9200 },
  { agentId: 'delivery', text: 'Primer microservicio (pagos) extraíble en 4 semanas.', timestamp: 9800 },
];

// ===== MOCK ENGINE =====
const scenarioMap: Record<string, MockResults> = {
  'logistics-automation': { agentReviews: logisticsReviews, consensus: logisticsConsensus, roadmap: logisticsRoadmap, summary: logisticsSummary, animationMessages: logisticsMessages, strategicAlternatives: logisticsAlternatives, decisionMatrix: logisticsMatrix, tradeoffs: logisticsTradeoffs, businessImpact: logisticsBusinessImpact, architectureDetails, wellArchitected: logisticsWellArchitected, futureProjection: logisticsFutureProjection, costValueMap: logisticsCostValueMap, warRoom: logisticsWarRoom },
  'financial-genai': { agentReviews: financialReviews, consensus: financialConsensus, roadmap: financialRoadmap, summary: financialSummary, animationMessages: financialMessages, strategicAlternatives: financialAlternatives, decisionMatrix: financialMatrix, tradeoffs: financialTradeoffs, businessImpact: financialBusinessImpact, architectureDetails, wellArchitected: financialWellArchitected, futureProjection: financialFutureProjection, costValueMap: financialCostValueMap, warRoom: financialWarRoom },
  'retail-modernization': { agentReviews: retailReviews, consensus: retailConsensus, roadmap: retailRoadmap, summary: retailSummary, animationMessages: retailMessages, strategicAlternatives: retailAlternatives, decisionMatrix: retailMatrix, tradeoffs: retailTradeoffs, businessImpact: retailBusinessImpact, architectureDetails, wellArchitected: retailWellArchitected, futureProjection: retailFutureProjection, costValueMap: retailCostValueMap, warRoom: retailWarRoom },
};

// Map challenge types to closest scenario
const challengeTypeMap: Record<ChallengeType, string> = {
  'automation': 'logistics-automation',
  'generative-ai': 'financial-genai',
  'modernization': 'retail-modernization',
  'aws-migration': 'retail-modernization',
  'cost-optimization': 'retail-modernization',
  'security': 'financial-genai',
  'custom-software': 'logistics-automation',
};

export function getMockResults(scenarioId: string | null, challengeType: ChallengeType): MockResults {
  if (scenarioId && scenarioMap[scenarioId]) {
    return scenarioMap[scenarioId];
  }
  const mapped = challengeTypeMap[challengeType];
  return scenarioMap[mapped];
}
