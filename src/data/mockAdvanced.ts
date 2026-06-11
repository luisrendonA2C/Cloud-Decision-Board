import type { WellArchitectedScores, FutureProjectionMilestone, CostValuePoint, WarRoomMessage } from '../types';

// ===== LOGISTICS =====
export const logisticsWellArchitected: WellArchitectedScores = {
  current: { operationalExcellence: 4, security: 5, reliability: 5, performance: 4, costOptimization: 3, sustainability: 4 },
  target: { operationalExcellence: 9, security: 8, reliability: 8, performance: 8, costOptimization: 9, sustainability: 7 },
};

export const logisticsFutureProjection: FutureProjectionMilestone[] = [
  { month: 0, label: 'Estado Actual', automationLevel: 5, monthlyCost: '€50.000', processingTime: '48-72h', riskLevel: 'High', maturity: 'Manual' },
  { month: 3, label: 'MVP Deployed', automationLevel: 35, monthlyCost: '€28.000', processingTime: '12h', riskLevel: 'Medium', maturity: 'Reglas básicas' },
  { month: 6, label: 'AI Classification Active', automationLevel: 72, monthlyCost: '€12.000', processingTime: '2h', riskLevel: 'Low', maturity: 'IA + Reglas' },
  { month: 12, label: 'Target Operating Model', automationLevel: 95, monthlyCost: '€3.500', processingTime: '< 5 min', riskLevel: 'Low', maturity: 'Full Automation' },
];

export const logisticsCostValueMap: CostValuePoint[] = [
  { alternativeId: 'quick-automation', cost: 3, value: 5 },
  { alternativeId: 'serverless-intelligent', cost: 5, value: 8 },
  { alternativeId: 'full-ai-ops', cost: 9, value: 10 },
];

export const logisticsWarRoom: WarRoomMessage[] = [
  { agentId: 'cloud-architect', text: 'Serverless es el patrón ideal para este workload event-driven. SQS + Lambda + Step Functions.', type: 'statement' },
  { agentId: 'security', text: 'Aceptable, pero IAM least-privilege y KMS para datos en tránsito deben estar desde día 1.', type: 'challenge' },
  { agentId: 'finops', text: 'El 60% es automatizable con reglas. Reservar Bedrock solo para el 40% complejo reduce costes un 70%.', type: 'challenge' },
  { agentId: 'ai-specialist', text: 'Acepto enfoque híbrido. Reglas primero, Bedrock para clasificación compleja. ROI más rápido.', type: 'statement' },
  { agentId: 'delivery', text: 'MVP con reglas en 4 semanas. IA en fase 2. Reduce riesgo y demuestra valor inmediato.', type: 'statement' },
  { agentId: 'consensus', text: 'Recomendación: Serverless Intelligent Ticketing. Enfoque híbrido reglas + IA. Balanced path seleccionado.', type: 'resolution' },
];

// ===== FINANCIAL =====
export const financialWellArchitected: WellArchitectedScores = {
  current: { operationalExcellence: 5, security: 6, reliability: 7, performance: 6, costOptimization: 5, sustainability: 5 },
  target: { operationalExcellence: 8, security: 10, reliability: 9, performance: 7, costOptimization: 7, sustainability: 6 },
};

export const financialFutureProjection: FutureProjectionMilestone[] = [
  { month: 0, label: 'Estado Actual', automationLevel: 10, monthlyCost: '€46.000', processingTime: '3 días', riskLevel: 'High', maturity: 'Manual / Email' },
  { month: 3, label: 'PoC Validado', automationLevel: 25, monthlyCost: '€38.000', processingTime: '4h (subset)', riskLevel: 'Medium', maturity: 'RAG básico' },
  { month: 6, label: 'Shadow Mode Complete', automationLevel: 50, monthlyCost: '€30.000', processingTime: '30 min', riskLevel: 'Medium', maturity: 'Guardrails activos' },
  { month: 12, label: 'Full Production', automationLevel: 75, monthlyCost: '€22.000', processingTime: '< 1 min', riskLevel: 'Low', maturity: 'Regulated AI' },
];

export const financialCostValueMap: CostValuePoint[] = [
  { alternativeId: 'knowledge-chatbot', cost: 3, value: 4 },
  { alternativeId: 'regulated-ai-assistant', cost: 6, value: 8 },
  { alternativeId: 'enterprise-ai-platform', cost: 9, value: 10 },
];

export const financialWarRoom: WarRoomMessage[] = [
  { agentId: 'ai-specialist', text: 'Bedrock + RAG con Knowledge Bases es técnicamente viable. Claude 3.5 para documentos legales.', type: 'statement' },
  { agentId: 'security', text: 'BLOQUEANTE: Sin Guardrails, auditoría y VPC aislada, este proyecto NO puede ir a producción en banca.', type: 'challenge' },
  { agentId: 'delivery', text: 'Shadow mode de 4 semanas es obligatorio. Timeline mínimo: 16 semanas. No negociable.', type: 'challenge' },
  { agentId: 'finops', text: 'ROI positivo en 2 meses pese al overhead de seguridad. €6K/mes vs €17K/mes en carga legal.', type: 'statement' },
  { agentId: 'cloud-architect', text: 'PrivateLink + VPC aislada + zero internet exposure. Arquitectura viable bajo constraints.', type: 'statement' },
  { agentId: 'consensus', text: 'Recomendación: Regulated AI Assistant. Security-first approach. Shadow mode antes de go-live.', type: 'resolution' },
];

// ===== RETAIL =====
export const retailWellArchitected: WellArchitectedScores = {
  current: { operationalExcellence: 3, security: 4, reliability: 4, performance: 5, costOptimization: 4, sustainability: 3 },
  target: { operationalExcellence: 8, security: 8, reliability: 9, performance: 9, costOptimization: 8, sustainability: 7 },
};

export const retailFutureProjection: FutureProjectionMilestone[] = [
  { month: 0, label: 'Estado Actual', automationLevel: 10, monthlyCost: '€65.000', processingTime: 'Deploys 2h', riskLevel: 'High', maturity: 'Monolito on-prem' },
  { month: 3, label: 'Lift & Shift + CI/CD', automationLevel: 30, monthlyCost: '€45.000', processingTime: 'Deploy 10min', riskLevel: 'Medium', maturity: 'Cloud básico' },
  { month: 6, label: '3 Microservicios Live', automationLevel: 55, monthlyCost: '€35.000', processingTime: 'Deploy 2min', riskLevel: 'Medium', maturity: 'Hybrid cloud' },
  { month: 12, label: 'Full Microservices', automationLevel: 85, monthlyCost: '€25.000', processingTime: 'Zero-downtime', riskLevel: 'Low', maturity: 'Cloud-native' },
];

export const retailCostValueMap: CostValuePoint[] = [
  { alternativeId: 'lift-and-shift', cost: 7, value: 4 },
  { alternativeId: 'strangler-microservices', cost: 5, value: 8 },
  { alternativeId: 'full-serverless', cost: 4, value: 9 },
];

export const retailWarRoom: WarRoomMessage[] = [
  { agentId: 'delivery', text: 'Black Friday en 6 meses. Necesitamos escalar ANTES. Lift-and-shift como fase 0.', type: 'statement' },
  { agentId: 'cloud-architect', text: 'Lift-and-shift no resuelve deuda técnica. Strangler Fig: migrar servicio a servicio.', type: 'challenge' },
  { agentId: 'security', text: 'Migrar vulnerabilidades a cloud las amplifica. WAF y Security Groups desde día 1.', type: 'challenge' },
  { agentId: 'finops', text: 'Fargate + auto-scaling reduce costes 40%. Spot instances para Black Friday extra capacity.', type: 'statement' },
  { agentId: 'delivery', text: 'Compromiso: lift-and-shift fase 0 (4 sem) + strangler fig continuo. Lo mejor de ambos mundos.', type: 'statement' },
  { agentId: 'consensus', text: 'Recomendación: Strangler Fig con fase 0 lift-and-shift. Resuelve urgencia y habilita modernización.', type: 'resolution' },
];
