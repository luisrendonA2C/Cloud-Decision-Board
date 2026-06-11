# Design Document: Cloud Decision Board

## Overview

Cloud Decision Board is a frontend-only React application that simulates a virtual AWS advisory committee. The user describes a business challenge, and the system performs a scripted multi-agent analysis through a visually impressive animation sequence, culminating in a consensus recommendation with architecture diagrams and implementation roadmap.

The application is a linear 8-screen sequential experience with no backend dependencies. All data is generated from static mock structures keyed by challenge type and demo scenario. The primary success criterion is visual polish and animation quality, particularly on the Board Activation screen which serves as the hero experience.

### Key Design Decisions

1. **State machine for navigation**: A finite state machine manages screen progression, enforcing sequential flow with backward navigation support.
2. **Choreographed animation timeline**: The Board Activation screen uses a pre-defined animation timeline (8–15 seconds) orchestrated via Framer Motion's sequence/stagger APIs rather than real-time agent processing.
3. **Static mock data indexed by scenario**: All mock data lives in TypeScript modules, keyed by challenge type, with no runtime generation or randomness.
4. **Component-per-screen architecture**: Each screen is an isolated route component with shared layout, transition wrappers, and a global navigation context.

## Architecture

```mermaid
graph TD
    subgraph App Shell
        Router[React Router / Screen Router]
        NavCtx[Navigation Context]
        ThemeProvider[Theme / Design Tokens]
    end

    subgraph Screens
        S1[Landing Screen]
        S2[Challenge Input Screen]
        S3[Board Activation Screen]
        S4[Specialist Reviews Screen]
        S5[Consensus Decision Screen]
        S6[Architecture Screen]
        S7[Roadmap Screen]
        S8[Summary Screen]
    end

    subgraph Shared
        AnimWrapper[Screen Transition Wrapper]
        ProgressBar[Progress Indicator]
        MockDataService[Mock Data Service]
        NavControls[Navigation Controls]
    end

    subgraph Board Activation Internals
        Timeline[Animation Timeline Controller]
        AgentNodes[Agent Workstation Components]
        ConsensusCore[Consensus Engine Core]
        ConnectionLines[Animated Connection Paths]
        CommFeed[Communication Feed]
        Packets[Challenge & Insight Packets]
    end

    Router --> S1 & S2 & S3 & S4 & S5 & S6 & S7 & S8
    NavCtx --> Router
    NavCtx --> ProgressBar
    NavCtx --> NavControls
    S3 --> Timeline
    Timeline --> AgentNodes & ConsensusCore & ConnectionLines & CommFeed & Packets
    S2 --> MockDataService
    S4 --> MockDataService
    S5 --> MockDataService
    S7 --> MockDataService
    S8 --> MockDataService
```

### Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| UI Framework | React 18+ (Vite) | Component rendering, state management |
| Styling | Tailwind CSS 3 | Utility-first styling, dark theme, responsive |
| Animation | Framer Motion 10+ | Screen transitions, Board Activation choreography |
| Icons | Lucide React | Consistent iconography across screens |
| Routing | React Router v6 (or simple state) | Screen navigation (could be simplified to state-based for linear flow) |
| Build | Vite | Fast dev server, production bundling |

## Components and Interfaces

### Core Components

```
src/
├── App.tsx                          # Root app with providers
├── main.tsx                         # Entry point
├── contexts/
│   └── NavigationContext.tsx         # Navigation state machine
├── components/
│   ├── layout/
│   │   ├── ScreenTransition.tsx     # Framer Motion page transition wrapper
│   │   ├── ProgressIndicator.tsx    # 8-step progress bar
│   │   └── NavigationControls.tsx   # Back/Next buttons
│   ├── shared/
│   │   ├── Button.tsx               # Primary/secondary button variants
│   │   ├── Card.tsx                 # Reusable card container
│   │   ├── ScoreGauge.tsx           # Visual score indicator (radial/bar)
│   │   ├── Toast.tsx                # Toast notification component
│   │   └── Badge.tsx                # Risk/priority badges
│   └── board-activation/
│       ├── AgentWorkstation.tsx      # Individual agent node with states
│       ├── ConsensusEngineCore.tsx   # Central processing hub visual
│       ├── ConnectionLine.tsx        # Animated SVG path between nodes
│       ├── ChallengePacket.tsx       # Traveling data packet visual
│       ├── InsightPacket.tsx         # Inter-agent communication packet
│       ├── CommunicationFeed.tsx     # Live log-style message feed
│       ├── ActivityTimeline.tsx      # Chronological activation timeline
│       └── AnimationController.tsx   # Orchestrates full sequence timing
├── screens/
│   ├── LandingScreen.tsx
│   ├── ChallengeInputScreen.tsx
│   ├── BoardActivationScreen.tsx
│   ├── SpecialistReviewsScreen.tsx
│   ├── ConsensusDecisionScreen.tsx
│   ├── ArchitectureScreen.tsx
│   ├── RoadmapScreen.tsx
│   └── SummaryScreen.tsx
├── data/
│   ├── mockAgentReviews.ts          # Agent review data per scenario
│   ├── mockConsensus.ts             # Consensus decision data per scenario
│   ├── mockRoadmap.ts               # Roadmap phases per scenario
│   ├── mockArchitecture.ts          # Architecture diagram data
│   ├── demoScenarios.ts             # 3 pre-defined challenge form data
│   └── agentDefinitions.ts          # Agent metadata (name, icon, color)
├── types/
│   └── index.ts                     # TypeScript interfaces
├── hooks/
│   ├── useNavigation.ts             # Navigation context hook
│   └── useAnimationTimeline.ts      # Board activation timing hook
└── styles/
    └── theme.ts                     # Design tokens (colors, spacing)
```

### Key Interfaces

```typescript
// Navigation State Machine
interface NavigationState {
  currentScreen: ScreenId;
  furthestReached: ScreenId;
  challengeData: ChallengeFormData | null;
  selectedScenario: DemoScenarioId | null;
}

type ScreenId = 
  | 'landing' 
  | 'challenge-input' 
  | 'board-activation' 
  | 'specialist-reviews' 
  | 'consensus-decision' 
  | 'architecture' 
  | 'roadmap' 
  | 'summary';

// Challenge Form
interface ChallengeFormData {
  companyName: string;       // max 100 chars
  industry: string;          // max 50 chars
  companySize: CompanySize;
  challengeType: ChallengeType;
  problemDescription: string; // max 1000 chars
  mainObjective: string;     // max 500 chars
}

type CompanySize = '1-50' | '51-200' | '201-1000' | '1001-5000' | '5000+';
type ChallengeType = 
  | 'aws-migration' 
  | 'automation' 
  | 'generative-ai' 
  | 'modernization' 
  | 'cost-optimization' 
  | 'security' 
  | 'custom-software';

type DemoScenarioId = 'logistics-automation' | 'financial-genai' | 'retail-modernization';

// Agent System
interface AgentDefinition {
  id: AgentId;
  name: string;
  icon: string;         // Lucide icon name
  color: string;        // Agent accent color
  description: string;
}

type AgentId = 'cloud-architect' | 'ai-specialist' | 'automation' | 'security' | 'finops' | 'delivery';

interface AgentReview {
  agentId: AgentId;
  diagnosis: string;
  recommendation: string;
  risk: 'Low' | 'Medium' | 'High';
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  confidence: number;  // 0-100
}

// Consensus
interface ConsensusDecision {
  recommendation: string;   // min 2 sentences
  scores: {
    impact: number;        // 1-10
    complexity: number;    // 1-10
    risk: number;          // 1-10
    priority: number;      // 1-10
  };
  justification: string;   // min 3 sentences
}

// Roadmap
interface RoadmapPhase {
  name: 'Discovery' | 'MVP' | 'AI/AWS Integration' | 'Security & FinOps' | 'Production';
  objective: string;
  deliverables: string[];  // min 2
  risks: string[];         // min 1
}

// Board Activation Animation
type AgentAnimationState = 'waiting' | 'analyzing' | 'sharing-insight' | 'completed';

interface AnimationTimeline {
  totalDuration: number;  // 8000-15000ms
  agentSequence: AgentActivationEvent[];
  insightExchanges: InsightEvent[];
  consensusStart: number;  // ms offset
  consensusEnd: number;    // ms offset
}

interface AgentActivationEvent {
  agentId: AgentId;
  startTime: number;       // ms offset
  analyzingDuration: number;
  sharingDuration: number;
}

interface InsightEvent {
  fromAgent: AgentId;
  toAgent: AgentId;
  startTime: number;
  message: string;         // max 80 chars
}

// Communication Feed
interface FeedMessage {
  agentId: AgentId;
  text: string;           // max 80 chars
  timestamp: number;      // ms offset in animation
}
```

### Navigation Context API

```typescript
interface NavigationContextValue {
  state: NavigationState;
  canGoForward: boolean;
  canGoBack: boolean;
  goForward: () => void;
  goBack: () => void;
  goToScreen: (screen: ScreenId) => void;
  setChallengeData: (data: ChallengeFormData) => void;
  setSelectedScenario: (id: DemoScenarioId) => void;
  markScreenComplete: (screen: ScreenId) => void;
  getScreenIndex: (screen: ScreenId) => number;
}
```

## Data Models

### Mock Data Structure

All mock data is organized by challenge type and demo scenario:

```typescript
// data/mockAgentReviews.ts
const agentReviews: Record<ChallengeType, AgentReview[]> = {
  'aws-migration': [ /* 6 agent reviews */ ],
  'automation': [ /* 6 agent reviews */ ],
  'generative-ai': [ /* 6 agent reviews */ ],
  'modernization': [ /* 6 agent reviews */ ],
  'cost-optimization': [ /* 6 agent reviews */ ],
  'security': [ /* 6 agent reviews */ ],
  'custom-software': [ /* 6 agent reviews */ ],
};

// data/mockConsensus.ts
const consensusDecisions: Record<ChallengeType, ConsensusDecision> = {
  'aws-migration': { /* ... */ },
  // ... one per challenge type
};

// data/mockRoadmap.ts
const roadmaps: Record<ChallengeType, RoadmapPhase[]> = {
  'aws-migration': [ /* 5 phases */ ],
  // ...
};

// data/demoScenarios.ts
const demoScenarios: Record<DemoScenarioId, ChallengeFormData> = {
  'logistics-automation': { /* ... */ },
  'financial-genai': { /* ... */ },
  'retail-modernization': { /* ... */ },
};
```

### Navigation State Machine

```mermaid
stateDiagram-v2
    [*] --> landing
    landing --> challenge_input: Click "Iniciar análisis"
    challenge_input --> board_activation: Submit valid form
    board_activation --> specialist_reviews: Animation complete
    specialist_reviews --> consensus_decision: Reviews rendered
    consensus_decision --> architecture: Continue
    architecture --> roadmap: Continue
    roadmap --> summary: Continue
    
    note right of landing: Screen 1/8
    note right of summary: Screen 8/8
```

Backward navigation is allowed to any previously visited screen. The `furthestReached` field tracks the maximum screen index achieved, enabling forward navigation up to that point even after going backward.

### Animation Timeline Structure

The Board Activation animation follows a fixed choreography:

| Time (ms) | Event |
|-----------|-------|
| 0 | Challenge Packet appears at entry point |
| 500–2000 | Packet travels to first 2 agents (Cloud Architect, AI Specialist) |
| 2000–4000 | Agents 1-2 analyzing; Packet reaches Agents 3-4 |
| 4000–6000 | Agents 3-4 analyzing; Agents 1-2 share insights; Packet reaches Agents 5-6 |
| 6000–8000 | Agents 5-6 analyzing; Inter-agent insight exchanges |
| 8000–10000 | All agents complete; Insights converge to Consensus Engine |
| 10000–12000 | Consensus Engine synthesis animation |
| 12000 | Navigation to Specialist Reviews |

This produces a ~12 second total duration (within the 8–15 second constraint) with overlapping agent activations (max 3 concurrent).

### Design Token System

```typescript
// styles/theme.ts
export const colors = {
  // Primary palette
  cloudBlue: '#3B82F6',       // Primary actions, key highlights
  techCyan: '#06B6D4',        // Agent connections, data flow
  completedGreen: '#10B981',  // Success states, completed agents
  enterpriseGray: '#1F2937',  // Backgrounds, cards
  
  // Background layers
  bgPrimary: '#0F172A',       // Deepest background (slate-900)
  bgSecondary: '#1E293B',     // Card backgrounds (slate-800)
  bgTertiary: '#334155',      // Elevated elements (slate-700)
  
  // Text
  textPrimary: '#F8FAFC',     // Headings (slate-50)
  textSecondary: '#CBD5E1',   // Body text (slate-300)
  textMuted: '#64748B',       // Labels, timestamps (slate-500)
  
  // Agent-specific accents
  agentColors: {
    'cloud-architect': '#3B82F6',  // Blue
    'ai-specialist': '#8B5CF6',    // Purple
    'automation': '#06B6D4',       // Cyan
    'security': '#EF4444',         // Red
    'finops': '#F59E0B',           // Amber
    'delivery': '#10B981',         // Green
  },
  
  // Functional
  white: '#FFFFFF',
  error: '#EF4444',
  warning: '#F59E0B',
};

export const typography = {
  fontFamily: {
    primary: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
  sizes: {
    hero: '3rem',       // Landing title
    h1: '2.25rem',      // Screen headings
    h2: '1.5rem',       // Section headings
    body: '1rem',       // Body text
    small: '0.875rem',  // Labels, timestamps
    xs: '0.75rem',      // Badges, micro-text
  },
};

export const animation = {
  screenTransition: { duration: 0.3, ease: 'easeInOut' },
  agentGlow: { duration: 0.3, ease: 'easeOut' },
  packetTravel: { duration: 1.5, ease: 'linear' },
  pulseLoop: { duration: 1.2, repeat: Infinity, ease: 'easeInOut' },
  feedMessage: { duration: 0.4, ease: 'easeOut' },
};
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Valid form submission enables navigation

*For any* `ChallengeFormData` where all required fields are non-empty strings within their character limits and dropdowns have valid selections, submitting the form SHALL result in navigation state transitioning to `board-activation`.

**Validates: Requirements 2.7**

### Property 2: Invalid form submission is blocked with validation

*For any* form state where at least one required field is empty or invalid at submission time, the form submission SHALL be rejected, navigation SHALL remain on `challenge-input`, and validation messages SHALL be produced for each invalid field while preserving all other entered data.

**Validates: Requirements 2.8**

### Property 3: Character limit enforcement

*For any* text input field with a maximum character limit N, and *for any* input string of length > N, the field value SHALL never exceed N characters.

**Validates: Requirements 2.9**

### Property 4: Challenge packet arrives before agent activation

*For any* animation timeline, and *for any* agent in the sequence, the Challenge_Packet arrival time at that agent's workstation SHALL be strictly less than the agent's transition time from Waiting to Analyzing state.

**Validates: Requirements 3.3**

### Property 5: Maximum concurrent analyzing agents

*For any* moment t within the animation timeline, the count of agents in the Analyzing state at time t SHALL be less than or equal to 3.

**Validates: Requirements 3.4**

### Property 6: Animation duration bounds

*For any* complete animation sequence, the total duration from Challenge_Packet entry to navigation trigger SHALL be at least 8000 milliseconds and at most 15000 milliseconds.

**Validates: Requirements 3.13**

### Property 7: Navigation forward enabled if and only if screen is complete

*For any* navigation state and *for any* screen, the forward navigation control SHALL be enabled if and only if the current screen has been marked as complete (or the current screen index is less than the furthestReached index).

**Validates: Requirements 10.2, 10.3**

### Property 8: Sequential navigation order enforcement

*For any* sequence of forward navigations starting from the Landing screen, the screens SHALL be visited in the exact order: Landing → Challenge Input → Board Activation → Specialist Reviews → Consensus Decision → Architecture → Roadmap → Summary, with no screen skipped.

**Validates: Requirements 10.1**

### Property 9: Backward navigation preserves state and forward access

*For any* navigation state where `furthestReached` is screen N, navigating backward to any screen with index < N SHALL succeed, SHALL preserve all `challengeData` and `selectedScenario` values unchanged, and SHALL keep forward navigation enabled up to screen N.

**Validates: Requirements 10.5, 10.6**

### Property 10: Consensus scores in valid range

*For any* `ConsensusDecision` record in the mock data, all four scores (impact, complexity, risk, priority) SHALL be integers in the range [1, 10] inclusive.

**Validates: Requirements 5.3**

### Property 11: Roadmap phase data completeness

*For any* `RoadmapPhase` record in the mock data, the objective SHALL be a non-empty string, the deliverables array SHALL contain at least 2 items, and the risks array SHALL contain at least 1 item.

**Validates: Requirements 7.2**

### Property 12: Mock data scenario distinguishability

*For any* two distinct `ChallengeType` values, the corresponding mock data (AgentReviews, ConsensusDecision, and RoadmapPhases) SHALL differ in at least one text field value, ensuring each scenario produces domain-specific content distinguishable from every other scenario.

**Validates: Requirements 7.4, 8.4, 11.3**

### Property 13: Mock data completeness and validity

*For any* `ChallengeType` in the set of 7 defined types, the mock data SHALL contain exactly 6 `AgentReview` records and exactly 1 `ConsensusDecision` record, with all string fields non-empty and all numeric fields within their specified valid ranges.

**Validates: Requirements 11.5, 11.6**

### Property 14: Feed message timing and length constraints

*For any* pair of consecutive `FeedMessage` entries in the animation timeline, the time difference SHALL be at most 2000 milliseconds, and *for any* individual `FeedMessage`, the text length SHALL be at most 80 characters.

**Validates: Requirements 12.3**

## Error Handling

Since this is a frontend-only application with no backend, network, or authentication dependencies, error handling is minimal and focused on defensive UI behavior:

### Form Validation Errors
- **Missing required fields**: Display inline validation messages adjacent to each empty field. Messages are red text below the field with the text "Este campo es requerido."
- **Character limit exceeded**: Prevent input beyond max length using `maxLength` HTML attribute. No error message needed — the browser silently enforces the limit.
- **Invalid dropdown state**: Dropdowns use controlled components with default empty selection. Submit button validation catches unselected dropdowns.

### Navigation Guards
- **Forward navigation when incomplete**: Forward button is disabled (grayed out with `pointer-events: none`). No error toast — the UI state makes it clear.
- **Direct URL access to future screens**: If using React Router, redirect to the furthest completed screen. If state-based routing, the screen simply won't render unreachable states.

### Animation Fallbacks
- **Animation frame drops**: Framer Motion handles requestAnimationFrame internally. If performance degrades, animations will appear slower but won't break.
- **Browser tab hidden during activation**: Use `document.visibilityState` to pause/resume the animation timeline. When the tab becomes visible again, resume from where it left off.
- **Component unmount during animation**: Framer Motion's `AnimatePresence` handles cleanup. Cancel any running timeouts/intervals on unmount.

### Mock Data Errors
- **Missing mock data key**: The TypeScript type system prevents this at compile time. At runtime, default to the `custom-software` challenge type data as fallback.
- **Invalid data shape**: TypeScript interfaces enforce shape at compile time. No runtime validation needed for static mock data.

### Toast/Modal Behavior
- **Export simulation toast**: Auto-dismiss after 4 seconds. User can dismiss early by clicking. Toast uses fixed positioning and does not block interaction.

## Testing Strategy

### Unit Tests (Example-Based)

Focus on specific behavior verification:

- **Landing Screen**: Renders title, subtitle, tagline, 3 benefit cards, CTA button. Button click navigates.
- **Challenge Input**: Form renders all fields. Demo scenarios auto-fill correctly. Submit with valid data navigates.
- **Board Activation**: All 6 agents render. Consensus core renders. Animation completes and navigates.
- **Specialist Reviews**: 6 review cards render. Tab/card navigation switches content. First agent shows by default.
- **Consensus Decision**: Recommendation text, 4 score gauges, justification, 6 agent icons render.
- **Architecture**: All diagram components render with labels. Directional arrows present.
- **Roadmap**: 5 phases render in order with connectors. Content varies by scenario.
- **Summary**: 6 sections in order. Export button shows toast on click.
- **Progress Indicator**: Shows correct position (X/8) for each screen.
- **Screen Transitions**: Transition duration between 200-500ms config.

### Property-Based Tests

Using `fast-check` as the property-based testing library for TypeScript/React:

| Property | What It Tests | Min Iterations |
|----------|---------------|----------------|
| Property 1 | Form validation accepts all valid inputs | 100 |
| Property 2 | Form validation rejects all invalid inputs | 100 |
| Property 3 | Character limits enforced for any string | 100 |
| Property 4 | Timeline ordering: packet before activation | 100 |
| Property 5 | Timeline concurrency: max 3 analyzing | 100 |
| Property 6 | Timeline duration: 8–15 seconds | 100 |
| Property 7 | Navigation: forward iff complete | 100 |
| Property 8 | Navigation: sequential order | 100 |
| Property 9 | Navigation: backward preserves state | 100 |
| Property 10 | Consensus scores in [1,10] | 100 |
| Property 11 | Roadmap phase completeness | 100 |
| Property 12 | Scenario distinguishability | 100 |
| Property 13 | Mock data completeness | 100 |
| Property 14 | Feed message timing/length | 100 |

Each property test tagged with: `Feature: cloud-decision-board, Property {N}: {title}`

### Integration/Visual Tests

- **Screen flow walkthrough**: Simulate full 8-screen journey with demo scenario 1.
- **Responsive check**: Render at 1024px viewport, verify no overflow.
- **Animation performance**: Manual profiling for 30 FPS target.
- **Accessibility**: Keyboard navigation through screens, focus management, contrast ratios.

### Test Framework Configuration

- **Runner**: Vitest (fast, Vite-native)
- **Component testing**: React Testing Library
- **Property testing**: fast-check
- **Configuration**: Each property test runs minimum 100 iterations via `fc.assert(property, { numRuns: 100 })`