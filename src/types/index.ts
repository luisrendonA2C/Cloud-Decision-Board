// ===== Navigation =====
export type ScreenId =
  | 'landing'
  | 'challenge-input'
  | 'board-activation'
  | 'specialist-reviews'
  | 'consensus-decision'
  | 'architecture'
  | 'roadmap'
  | 'summary';

export const SCREEN_ORDER: ScreenId[] = [
  'landing',
  'challenge-input',
  'board-activation',
  'specialist-reviews',
  'consensus-decision',
  'architecture',
  'roadmap',
  'summary',
];

export interface NavigationState {
  currentScreen: ScreenId;
  furthestReached: ScreenId;
  challengeData: ChallengeFormData | null;
  selectedScenario: DemoScenarioId | null;
  mockResults: MockResults | null;
}

// ===== Challenge Form =====
export type CompanySize = '1-50' | '51-200' | '201-1000' | '1001-5000' | '5000+';

export type ChallengeType =
  | 'aws-migration'
  | 'automation'
  | 'generative-ai'
  | 'modernization'
  | 'cost-optimization'
  | 'security'
  | 'custom-software';

export type DemoScenarioId = 'logistics-automation' | 'financial-genai' | 'retail-modernization';

export interface ChallengeFormData {
  companyName: string;
  industry: string;
  companySize: CompanySize;
  challengeType: ChallengeType;
  description: string;
  goal: string;
}

// ===== Agent System =====
export type AgentId =
  | 'cloud-architect'
  | 'ai-specialist'
  | 'automation'
  | 'security'
  | 'finops'
  | 'delivery';

export interface AgentDefinition {
  id: AgentId;
  name: string;
  role: string;
  icon: string;
  color: string;
  description: string;
}

export type AgentAnimationState = 'waiting' | 'analyzing' | 'sharing-insight' | 'completed';

export interface AgentReview {
  agentId: AgentId;
  diagnosis: string;
  recommendation: string;
  risk: 'Low' | 'Medium' | 'High';
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  confidence: number;
}

// ===== Consensus =====
export interface ConsensusDecision {
  recommendation: string;
  scores: {
    impact: number;
    complexity: number;
    risk: number;
    priority: number;
  };
  justification: string;
  recommendedOptionId: string;
  whyThisOption: string;
  keyTradeoffs: string[];
  expectedBusinessImpact: string;
  mainRisk: string;
  nextDecisionRequired: string;
}

// ===== Roadmap =====
export interface RoadmapPhase {
  name: string;
  objective: string;
  deliverables: string[];
  risks: string[];
  duration: string;
}

// ===== Executive Summary =====
export interface ExecutiveSummary {
  problem: string;
  recommendation: string;
  architectureOverview: string;
  impact: string;
  risks: string;
  nextSteps: string[];
}

// ===== Animation =====
export interface AnimationEvent {
  timestamp: number;
  type: 'packet-arrive' | 'agent-activate' | 'agent-analyzing' | 'insight-share' | 'agent-complete' | 'message' | 'converge' | 'consensus-start' | 'consensus-complete';
  agentId?: AgentId;
  targetAgentId?: AgentId;
  message?: string;
}

export interface FeedMessage {
  agentId: AgentId;
  text: string;
  timestamp: number;
}

// ===== Mock Results =====
export interface MockResults {
  agentReviews: AgentReview[];
  consensus: ConsensusDecision;
  roadmap: RoadmapPhase[];
  summary: ExecutiveSummary;
  animationMessages: FeedMessage[];
  strategicAlternatives: StrategicAlternative[];
  decisionMatrix: DecisionMatrix;
  tradeoffs: Tradeoff[];
  businessImpact: BusinessImpact;
  architectureDetails: Record<string, ArchitectureComponentDetail>;
  wellArchitected: WellArchitectedScores;
  futureProjection: FutureProjectionMilestone[];
  costValueMap: CostValuePoint[];
  warRoom: WarRoomMessage[];
}

// ===== Strategic Alternatives =====
export interface StrategicAlternative {
  id: string;
  name: string;
  description: string;
  estimatedCost: string;
  deliveryTime: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  complexity: number; // 1-10
  scalability: number; // 1-10
  bestFor: string;
  mainDrawback: string;
  recommended?: boolean;
}

// ===== Decision Matrix =====
export interface DecisionMatrix {
  criteria: string[];
  scores: Record<string, number[]>; // alternativeId -> scores per criteria
  winner: string; // alternativeId
  reasoning: string;
}

// ===== Trade-offs =====
export interface Tradeoff {
  id: string;
  title: string;
  perspective1: { agentId: AgentId; position: string };
  perspective2: { agentId: AgentId; position: string };
  resolution: string;
}

// ===== Business Impact =====
export interface BusinessImpact {
  currentPain: string;
  estimatedCostImpact: string;
  peopleAffected: string;
  urgency: 'Low' | 'Medium' | 'High' | 'Critical';
  riskLevel: 'Low' | 'Medium' | 'High';
  expectedValue: string;
  timeSaved: string;
  costReduction: string;
  deliveryEffort: string;
  confidence: number;
}

// ===== Architecture Component Detail =====
export interface ArchitectureComponentDetail {
  name: string;
  whySelected: string;
  benefits: string[];
  risks: string[];
  alternatives: string[];
}

// ===== Well-Architected Assessment =====
export interface WellArchitectedScores {
  current: PillarScores;
  target: PillarScores;
}

export interface PillarScores {
  operationalExcellence: number;
  security: number;
  reliability: number;
  performance: number;
  costOptimization: number;
  sustainability: number;
}

// ===== Future State Projection =====
export interface FutureProjectionMilestone {
  month: number;
  label: string;
  automationLevel: number;
  monthlyCost: string;
  processingTime: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  maturity: string;
}

// ===== Cost vs Value Map =====
export interface CostValuePoint {
  alternativeId: string;
  cost: number; // 1-10
  value: number; // 1-10
}

// ===== Board War Room =====
export interface WarRoomMessage {
  agentId: AgentId | 'consensus';
  text: string;
  type: 'statement' | 'challenge' | 'resolution';
}
