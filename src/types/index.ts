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
}
