# Implementation Plan: Cloud Decision Board

## Overview

Implement a frontend-only React application simulating a virtual AWS advisory committee. The application is an 8-screen sequential experience featuring a choreographed Board Activation animation as the hero experience. Built with React 18 + Vite + Tailwind CSS + Framer Motion + Lucide React, all data from static TypeScript mock modules.

Critical path for 2-day hackathon: Project Setup → Navigation System → Landing → Challenge Input → Board Activation → Specialist Reviews → Consensus → remaining screens.

## Tasks

- [ ] 1. Project scaffolding, types, and design tokens
  - [ ] 1.1 Initialize Vite + React + TypeScript project with Tailwind CSS, Framer Motion, Lucide React, and Vitest + React Testing Library + fast-check
    - Create the project with `npm create vite@latest`, install dependencies
    - Configure Tailwind with dark mode, Vitest with jsdom environment
    - Set up directory structure: `src/contexts/`, `src/components/layout/`, `src/components/shared/`, `src/components/board-activation/`, `src/screens/`, `src/data/`, `src/types/`, `src/hooks/`, `src/styles/`
    - _Requirements: 9.1, 9.2_

  - [ ] 1.2 Create TypeScript interfaces and type definitions in `src/types/index.ts`
    - Define all types: `ScreenId`, `NavigationState`, `ChallengeFormData`, `CompanySize`, `ChallengeType`, `DemoScenarioId`, `AgentId`, `AgentDefinition`, `AgentReview`, `ConsensusDecision`, `RoadmapPhase`, `AgentAnimationState`, `AnimationTimeline`, `AgentActivationEvent`, `InsightEvent`, `FeedMessage`
    - _Requirements: 2.1, 3.1, 4.2, 5.2, 7.1, 11.1_

  - [ ] 1.3 Create design token system in `src/styles/theme.ts`
    - Define color palette: cloudBlue, techCyan, completedGreen, enterpriseGray, background layers, text colors, agent-specific accents
    - Define typography: font families (Inter, JetBrains Mono), size scale (hero through xs)
    - Define animation presets: screenTransition, agentGlow, packetTravel, pulseLoop, feedMessage
    - _Requirements: 9.1, 9.2, 9.5_

  - [ ] 1.4 Create agent definitions in `src/data/agentDefinitions.ts`
    - Define 6 agents: Cloud Architect, AI Specialist, Automation Specialist, Security Specialist, FinOps Specialist, Delivery Manager
    - Each with id, name, Lucide icon name, accent color, and description
    - _Requirements: 3.1, 3.14, 4.1_

- [ ] 2. Navigation context and layout components
  - [ ] 2.1 Implement Navigation Context in `src/contexts/NavigationContext.tsx`
    - Implement state machine: currentScreen, furthestReached, challengeData, selectedScenario
    - Implement actions: goForward, goBack, goToScreen, setChallengeData, setSelectedScenario, markScreenComplete
    - Enforce sequential order: landing → challenge-input → board-activation → specialist-reviews → consensus-decision → architecture → roadmap → summary
    - Forward navigation enabled only if current screen is complete OR currentScreen index < furthestReached
    - Backward navigation to any previously completed screen preserving all data
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 10.6_

  - [ ]* 2.2 Write property tests for navigation state machine
    - **Property 7: Navigation forward enabled if and only if screen is complete**
    - **Property 8: Sequential navigation order enforcement**
    - **Property 9: Backward navigation preserves state and forward access**
    - **Validates: Requirements 10.1, 10.2, 10.3, 10.5, 10.6**

  - [ ] 2.3 Implement layout components: `ScreenTransition.tsx`, `ProgressIndicator.tsx`, `NavigationControls.tsx`
    - ScreenTransition: Framer Motion wrapper with 200-500ms animated transitions between screens
    - ProgressIndicator: Shows current position X/8 with visual step indicators
    - NavigationControls: Back/Next buttons, Next disabled when canGoForward is false
    - _Requirements: 9.3, 10.4_

  - [ ] 2.4 Implement shared UI components: `Button.tsx`, `Card.tsx`, `ScoreGauge.tsx`, `Toast.tsx`, `Badge.tsx`
    - Button: Primary/secondary variants with consistent styling
    - Card: Dark-themed card container with border and optional glow
    - ScoreGauge: Radial or bar chart for numeric scores 1-10
    - Toast: Auto-dismiss notification (4 seconds), fixed positioned
    - Badge: Color-coded for risk (Low/Medium/High) and priority levels
    - _Requirements: 5.2, 5.3, 8.3, 9.1_

  - [ ] 2.5 Wire App.tsx with NavigationContext provider, screen routing, ScreenTransition, ProgressIndicator, and NavigationControls
    - Render current screen based on NavigationContext state
    - Wrap screen content in ScreenTransition for animated transitions
    - Display ProgressIndicator and NavigationControls persistently
    - _Requirements: 9.3, 10.1, 10.4_

- [ ] 3. Checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 4. Mock data layer
  - [ ] 4.1 Create demo scenarios data in `src/data/demoScenarios.ts`
    - Define 3 pre-filled ChallengeFormData objects: logistics-automation (ticket processing), financial-genai (internal support with security), retail-modernization (legacy app + cost optimization)
    - Each scenario maps to a specific ChallengeType
    - _Requirements: 2.3, 2.4, 2.5, 2.6_

  - [ ] 4.2 Create mock agent reviews in `src/data/mockAgentReviews.ts`
    - Define 6 AgentReview records per each of 7 challenge types (42 total records)
    - Each review has non-empty diagnosis, recommendation, valid risk/priority/confidence values
    - Domain-specific terminology per challenge type
    - _Requirements: 11.1, 11.3, 11.5, 11.6_

  - [ ] 4.3 Create mock consensus data in `src/data/mockConsensus.ts`
    - Define 1 ConsensusDecision per each of 7 challenge types
    - Recommendation (min 2 sentences), scores (integers 1-10), justification (min 3 sentences)
    - _Requirements: 5.1, 5.3, 5.4, 11.2, 11.5_

  - [ ] 4.4 Create mock roadmap data in `src/data/mockRoadmap.ts`
    - Define 5 RoadmapPhase records per each of 7 challenge types
    - Each phase: non-empty objective, min 2 deliverables, min 1 risk
    - Phase order: Discovery, MVP, AI/AWS Integration, Security & FinOps, Production
    - Content varies by challenge type
    - _Requirements: 7.1, 7.2, 7.4, 11.5_

  - [ ] 4.5 Create architecture diagram data in `src/data/mockArchitecture.ts`
    - Define component metadata: name, position, tier (client/processing/storage), connections
    - Components: User, Frontend Web, API Gateway, Lambda Coordinator, Amazon Bedrock, Specialist Agents, Consensus Engine, DynamoDB, S3 Reports, Dashboard
    - _Requirements: 6.1, 6.4_

  - [ ]* 4.6 Write property tests for mock data validity
    - **Property 10: Consensus scores in valid range [1,10]**
    - **Property 11: Roadmap phase data completeness (objective, 2+ deliverables, 1+ risks)**
    - **Property 12: Mock data scenario distinguishability across challenge types**
    - **Property 13: Mock data completeness (6 reviews + 1 consensus per challenge type, all fields non-empty)**
    - **Validates: Requirements 5.3, 7.2, 7.4, 8.4, 11.3, 11.5, 11.6**

- [ ] 5. Landing Screen and Challenge Input Screen
  - [ ] 5.1 Implement `LandingScreen.tsx`
    - Display title "Cloud Decision Board" as largest text, subtitle "Virtual AWS Advisory Team" below
    - Display tagline: "Convierte desafíos empresariales en decisiones cloud estratégicas mediante un comité virtual de especialistas."
    - Display CTA button "Iniciar análisis" with primary styling and distinct contrast
    - Display 3 benefit cards: "Análisis multidisciplinar", "Recomendación consensuada", "Roadmap accionable" with icons and descriptions
    - On CTA click: mark landing complete, navigate forward
    - All content above the fold at 1080p
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

  - [ ] 5.2 Implement `ChallengeInputScreen.tsx`
    - Render form with: company name (max 100), industry (max 50), company size dropdown, challenge type dropdown, problem description textarea (max 1000), main objective (max 500)
    - Company size options: 1-50, 51-200, 201-1000, 1001-5000, 5000+
    - Challenge type options: AWS Migration, Automation, Generative AI, Modernization, Cost Optimization, Security, Custom Software
    - 3 Demo Scenario buttons that auto-fill the form
    - Form validation: display error message adjacent to each empty required field on submit, prevent input beyond max lengths
    - On valid submit: store challenge data in NavigationContext, navigate forward
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9_

  - [ ]* 5.3 Write property tests for form validation
    - **Property 1: Valid form submission enables navigation** — any ChallengeFormData with all required fields non-empty and within limits → navigation transitions to board-activation
    - **Property 2: Invalid form submission is blocked** — any form with at least one empty required field → submission rejected, remains on challenge-input, validation messages shown
    - **Property 3: Character limit enforcement** — for any string of length > N, field value never exceeds N
    - **Validates: Requirements 2.7, 2.8, 2.9**

- [ ] 6. Board Activation Screen — Hero Experience
  - [ ] 6.1 Implement `AnimationController.tsx` and `useAnimationTimeline.ts` hook
    - Define animation timeline: 12-second choreography with agent sequence, insight exchanges, consensus timing
    - Manage animation state: current time offset, active agents, packet positions
    - Handle tab visibility: pause/resume on hidden/visible
    - Trigger navigation on completion via markScreenComplete + goForward
    - _Requirements: 3.4, 3.13, 12.7_

  - [ ]* 6.2 Write property tests for animation timeline
    - **Property 4: Challenge packet arrives before agent activation** — for any agent, packet arrival < agent analyzing start
    - **Property 5: Maximum concurrent analyzing agents ≤ 3** — at any time t, count(analyzing) ≤ 3
    - **Property 6: Animation duration bounds** — total duration between 8000ms and 15000ms
    - **Property 14: Feed message timing and length** — consecutive messages ≤ 2000ms apart, each ≤ 80 chars
    - **Validates: Requirements 3.3, 3.4, 3.13, 12.3**

  - [ ] 6.3 Implement `AgentWorkstation.tsx` component
    - Render agent node with name label, icon, accent color
    - Display state-based visuals: Waiting (dim), Analyzing (pulsing border, progress bar, data viz), Sharing Insight (glow burst), Completed (green checkmark)
    - Glow effect on state transitions lasting ≥ 300ms
    - Continuous looping ambient animation (500ms–2s cycle) while Analyzing
    - _Requirements: 3.1, 3.5, 3.14, 12.1, 12.2, 12.6_

  - [ ] 6.4 Implement `ConsensusEngineCore.tsx`, `ConnectionLine.tsx`, `ChallengePacket.tsx`, `InsightPacket.tsx`
    - ConsensusEngineCore: Central hub visual with synthesis animation when processing
    - ConnectionLine: Animated SVG paths between agents with directional arrows, illumination on data flow, particle/pulse effects
    - ChallengePacket: Visual data packet traveling along connection paths to each agent
    - InsightPacket: Smaller packet traveling between agent pairs with pulse effect on connection line
    - _Requirements: 3.2, 3.3, 3.6, 3.7, 3.10, 3.11, 3.14, 12.5_

  - [ ] 6.5 Implement `CommunicationFeed.tsx` and `ActivityTimeline.tsx`
    - CommunicationFeed: Log-style scrolling feed, messages appear at ≤ 2s intervals, attributed to named agents, ≤ 80 chars each, at least 12 distinct messages
    - ActivityTimeline: Chronological list of agent activations and insight events
    - _Requirements: 3.8, 3.9, 12.3, 12.4_

  - [ ] 6.6 Implement `BoardActivationScreen.tsx` — compose all sub-components
    - Operations center layout: 6 agent workstations arranged around central ConsensusEngineCore
    - Wire AnimationController to drive all sub-component states
    - Orchestrate full sequence: packet entry → agent activations → insight exchanges → convergence → consensus → auto-navigate
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 3.10, 3.11, 3.12, 3.13, 3.14_

- [ ] 7. Checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 8. Specialist Reviews and Consensus Screens
  - [ ] 8.1 Implement `SpecialistReviewsScreen.tsx`
    - Display 6 Agent_Review cards with tab or grid navigation
    - Each card: agent name, diagnosis, recommendation, risk badge, priority badge, confidence percentage
    - Default to first agent's review on load
    - Tab/card click switches displayed content
    - Navigation control to proceed to Consensus
    - Mark screen complete when reviews render
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_

  - [ ] 8.2 Implement `ConsensusDecisionScreen.tsx`
    - Display recommendation text block (≥ 2 sentences)
    - Display 4 ScoreGauge components for Impact, Complexity, Risk, Priority (integers 1-10)
    - Display justification text (≥ 3 sentences)
    - Display 6 agent icons/identifiers with unified verdict indicator
    - Navigation control to proceed to Architecture
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

- [ ] 9. Architecture, Roadmap, and Summary Screens
  - [ ] 9.1 Implement `ArchitectureScreen.tsx`
    - Static architecture diagram with 10 labeled components arranged in 3 tiers (client, processing, storage)
    - Directional arrows between components showing data flow
    - AWS-style icons/shapes and orange brand color for AWS services
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

  - [ ] 9.2 Implement `RoadmapScreen.tsx`
    - Display 5 phases in order: Discovery, MVP, AI/AWS Integration, Security & FinOps, Production
    - Each phase: objective, deliverables list, risks list
    - Visual connectors/step indicators between phases
    - Content varies by selected challenge type
    - Navigation control to proceed to Summary
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

  - [ ] 9.3 Implement `SummaryScreen.tsx`
    - Display 6 sections in order: Problem statement, Recommendation, Architecture overview, Impact assessment, Risks, Next steps
    - Each section: visible heading + at least one paragraph of mock content
    - "Exportar resumen" button that shows success toast for ≥ 3 seconds
    - Content corresponds to selected scenario/challenge type
    - _Requirements: 8.1, 8.2, 8.3, 8.4_

  - [ ]* 9.4 Write unit tests for Architecture, Roadmap, and Summary screens
    - Test all components render correctly
    - Test roadmap content varies by scenario
    - Test export button triggers toast
    - _Requirements: 6.1, 7.1, 7.4, 8.1, 8.3_

- [ ] 10. Responsive layout and visual polish
  - [ ] 10.1 Apply responsive layout and visual design standards across all screens
    - Ensure all screens render at 1024px+ width without horizontal scrolling, overflow, or truncation
    - Verify dark theme contrast on all foreground elements
    - Apply consistent color palette (no colors outside defined theme)
    - Verify typographic hierarchy: max 2 font families, 3+ distinct sizes
    - _Requirements: 9.1, 9.2, 9.4, 9.5_

- [ ] 11. Final checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties from the design document
- Unit tests validate specific examples and edge cases
- Critical path priority: Tasks 1 → 2 → 4 → 5 → 6 → 8 (Board Activation, Landing, Consensus)
- All data is static TypeScript — no runtime generation or network calls
- Animation choreography uses Framer Motion's sequence/stagger APIs with fixed timeline

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2", "1.3", "1.4"] },
    { "id": 2, "tasks": ["2.1", "2.4"] },
    { "id": 3, "tasks": ["2.2", "2.3", "2.5"] },
    { "id": 4, "tasks": ["4.1", "4.2", "4.3", "4.4", "4.5"] },
    { "id": 5, "tasks": ["4.6", "5.1", "5.2"] },
    { "id": 6, "tasks": ["5.3", "6.1"] },
    { "id": 7, "tasks": ["6.2", "6.3", "6.4", "6.5"] },
    { "id": 8, "tasks": ["6.6"] },
    { "id": 9, "tasks": ["8.1", "8.2"] },
    { "id": 10, "tasks": ["9.1", "9.2", "9.3"] },
    { "id": 11, "tasks": ["9.4", "10.1"] }
  ]
}
```
