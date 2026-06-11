# Project Structure

```
src/
├── App.tsx                          # Root app with providers
├── main.tsx                         # Entry point
├── contexts/
│   └── NavigationContext.tsx         # Navigation state machine (sequential 8-screen flow)
├── components/
│   ├── layout/
│   │   ├── ScreenTransition.tsx     # Framer Motion page transition wrapper
│   │   ├── ProgressIndicator.tsx    # 8-step progress bar
│   │   └── NavigationControls.tsx   # Back/Next buttons
│   ├── shared/
│   │   ├── Button.tsx               # Primary/secondary button variants
│   │   ├── Card.tsx                 # Reusable card container
│   │   ├── ScoreGauge.tsx           # Visual score indicator (1-10)
│   │   ├── Toast.tsx                # Auto-dismiss notification
│   │   └── Badge.tsx                # Risk/priority color-coded badges
│   └── board-activation/
│       ├── AgentWorkstation.tsx      # Individual agent node with state visuals
│       ├── ConsensusEngineCore.tsx   # Central processing hub
│       ├── ConnectionLine.tsx        # Animated SVG path between agents
│       ├── ChallengePacket.tsx       # Traveling data packet visual
│       ├── InsightPacket.tsx         # Inter-agent communication packet
│       ├── CommunicationFeed.tsx     # Live log-style message feed
│       ├── ActivityTimeline.tsx      # Chronological activation timeline
│       └── AnimationController.tsx   # Orchestrates full animation sequence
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
│   ├── agentDefinitions.ts          # 6 agent metadata (name, icon, color)
│   ├── demoScenarios.ts             # 3 pre-defined challenge form fills
│   ├── mockAgentReviews.ts          # Agent reviews keyed by ChallengeType
│   ├── mockConsensus.ts             # Consensus decisions keyed by ChallengeType
│   ├── mockRoadmap.ts               # Roadmap phases keyed by ChallengeType
│   └── mockArchitecture.ts          # Architecture diagram component data
├── types/
│   └── index.ts                     # All TypeScript interfaces and type aliases
├── hooks/
│   ├── useNavigation.ts             # Navigation context consumer hook
│   └── useAnimationTimeline.ts      # Board activation timing hook
└── styles/
    └── theme.ts                     # Design tokens (colors, typography, animation)
```

## Architecture Notes

- **One screen = one file** in `src/screens/`
- **Board Activation** is the most complex screen — decomposed into 8 sub-components in `src/components/board-activation/`
- **Data layer** is flat static files — no services, no API clients, no async
- **Navigation** is state-based (not React Router) — a context provider manages the sequential flow
- **Shared components** are generic UI primitives reused across screens
