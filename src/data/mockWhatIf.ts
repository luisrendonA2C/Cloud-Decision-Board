import type { AgentId } from '../types';

export type WhatIfId = 'budget-cut' | 'security-mandatory' | 'launch-4-weeks' | 'no-bedrock';

export interface WhatIfScenario {
  id: WhatIfId;
  label: string;
  emoji: string;
  description: string;
  scoreAdjustments: number[]; // adjustments to criteria: CostEff, Speed, Risk, Scale, Value, AWS
  recommendsOption: 0 | 1 | 2; // index into alternatives array (0=fastest, 1=balanced, 2=scalable)
  confidenceChange: number;
  warRoomReaction: { agentId: AgentId | 'consensus'; text: string };
  impactedArchComponents: string[]; // names to highlight/dim
  futureAutomationDelta: number; // change to month 12 automation %
  futureCostChange: string;
}

export const whatIfScenarios: WhatIfScenario[] = [
  {
    id: 'budget-cut',
    label: 'Budget -60%',
    emoji: '💰',
    description: 'Presupuesto reducido un 60%',
    scoreAdjustments: [3, 1, 0, -2, -1, 0], // boost cost efficiency, reduce scale/value
    recommendsOption: 0,
    confidenceChange: -12,
    warRoomReaction: { agentId: 'finops', text: 'Budget constraint detected. Recommending phased serverless adoption and delaying advanced AI workloads.' },
    impactedArchComponents: ['Amazon Bedrock', 'Dashboard'],
    futureAutomationDelta: -20,
    futureCostChange: '60% less',
  },
  {
    id: 'security-mandatory',
    label: 'Security First',
    emoji: '🔒',
    description: 'Seguridad como requisito bloqueante',
    scoreAdjustments: [-1, -1, 3, 0, 0, 1], // boost risk control, reduce speed
    recommendsOption: 1,
    confidenceChange: -5,
    warRoomReaction: { agentId: 'security', text: 'Security-first path required. Add audit trails, encryption boundaries and least-privilege IAM before any production deployment.' },
    impactedArchComponents: ['API Gateway', 'Lambda Coordinator', 'DynamoDB'],
    futureAutomationDelta: -8,
    futureCostChange: '+15% security overhead',
  },
  {
    id: 'launch-4-weeks',
    label: 'Launch 4 weeks',
    emoji: '🚀',
    description: 'Lanzamiento obligatorio en 4 semanas',
    scoreAdjustments: [-1, 3, -1, -2, -1, 0], // boost speed, reduce scale/risk/value
    recommendsOption: 0,
    confidenceChange: -18,
    warRoomReaction: { agentId: 'delivery', text: 'Four-week launch requires reducing scope to rules-based MVP. GenAI deferred to phase 2. CI/CD pipeline critical path.' },
    impactedArchComponents: ['Amazon Bedrock', 'Specialist Agents', 'Consensus Engine'],
    futureAutomationDelta: -30,
    futureCostChange: 'Same short-term, less long-term saving',
  },
  {
    id: 'no-bedrock',
    label: 'No Bedrock',
    emoji: '🚫',
    description: 'Amazon Bedrock no disponible',
    scoreAdjustments: [1, 1, 1, -1, -2, -1], // boost cost/speed/risk, reduce value/scale/aws
    recommendsOption: 0,
    confidenceChange: -15,
    warRoomReaction: { agentId: 'ai-specialist', text: 'Bedrock unavailable. Switching to deterministic workflow: Textract + Comprehend + Lambda rules engine. GenAI capabilities deferred.' },
    impactedArchComponents: ['Amazon Bedrock', 'Specialist Agents'],
    futureAutomationDelta: -25,
    futureCostChange: '-40% inference costs eliminated',
  },
];
