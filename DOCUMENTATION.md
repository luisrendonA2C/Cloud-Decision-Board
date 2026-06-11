# Cloud Decision Board — Product Documentation

## Virtual AWS Advisory Team | Decision Intelligence Platform

**Team:** Any2Cloud — Hackathon Internal 2025
**Version:** 1.0 MVP
**Date:** June 2025
**Status:** Demo-Ready

---

## 1. Executive Summary

Cloud Decision Board is an interactive decision intelligence platform that simulates a virtual committee of 6 AWS specialists analyzing business challenges in real-time. Unlike generic AI chatbots that produce a single recommendation, Cloud Decision Board enables users to:

- Compare multiple strategic alternatives
- Simulate business disruptions (What-If scenarios)
- Understand trade-offs between specialist perspectives
- Test architecture configurations interactively
- Project future business outcomes (Digital Twin)
- Generate client-ready deliverables

**One-liner:**
> "Un comité virtual de especialistas AWS e IA que analiza desafíos empresariales y genera recomendaciones estratégicas en minutos."

**Key differentiator vs ChatGPT:**
> ChatGPT gives a recommendation. Cloud Decision Board lets teams simulate strategic changes, see how agents react, understand architecture impact, and project future outcomes.

---

## 2. Product Vision

### Problem Statement

When a client wants to migrate to AWS, implement AI, automate processes, reduce costs, or modernize an application, it typically requires involvement from multiple specialists:
- Cloud Architect
- AI Specialist
- Automation Specialist
- Security Specialist
- FinOps Specialist
- Delivery Manager

Coordinating these experts takes weeks and costs thousands. Cloud Decision Board simulates this advisory committee to generate a structured initial recommendation in minutes.

### Target Users

| User | Use Case |
|------|----------|
| Commercial / Sales teams | Quick pre-qualification of opportunities |
| Technical Presales | Generate initial architecture proposals |
| Solution Architects | Compare strategies before deep-dive |
| Cloud Consultants | Structure discovery sessions |
| Automation teams | Identify quick wins and ROI |
| Clients in discovery phase | Understand options and trade-offs |

### Value Proposition

| Traditional Process | Cloud Decision Board |
|---|---|
| 2-4 weeks of meetings | 2 minutes of analysis |
| 6+ specialists coordinating | Virtual board, instant |
| Single recommendation | 3 strategic alternatives |
| No trade-off visibility | Explicit agent disagreements |
| Static PDF output | Interactive decision simulator |
| No what-if testing | Real-time scenario simulation |

---

## 3. Technical Architecture

### Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| UI Framework | React | 19 |
| Build Tool | Vite | 8.x |
| Language | TypeScript | Strict mode |
| Styling | Tailwind CSS | 4 (dark mode) |
| Animation | Framer Motion | 11+ |
| Icons | Lucide React | Latest |
| Routing | State-based (NavigationContext) | Custom |

### Key Constraints

- ✅ No backend
- ✅ No database
- ✅ No authentication/login
- ✅ No external APIs
- ✅ No chatbot
- ✅ All data from static TypeScript mock modules
- ✅ Zero network requests
- ✅ 140KB gzipped bundle
- ✅ Single `npm run dev` to start

### Project Structure

```
src/
├── App.tsx                           # Root with NavigationProvider + screen routing
├── main.tsx                          # Entry point
├── index.css                         # Tailwind + custom animations
├── contexts/
│   └── NavigationContext.tsx          # 8-screen state machine
├── components/
│   ├── layout/
│   │   └── ProgressIndicator.tsx     # 8-step navigation bar
│   ├── board-activation/
│   │   ├── AgentWorkstation.tsx      # Agent node with 4 visual states
│   │   ├── ConsensusEngineCore.tsx   # Central pulsing hub
│   │   ├── ConnectionLines.tsx       # SVG animated paths + packets
│   │   └── CommunicationFeed.tsx     # Real-time log feed
│   └── DecisionSimulator.tsx         # 5-control priority panel
├── screens/
│   ├── LandingScreen.tsx             # Hero + CTA
│   ├── ChallengeInputScreen.tsx      # Form + 3 demo scenarios
│   ├── BoardActivationScreen.tsx     # Multi-Agent Factory (12s animation)
│   ├── SpecialistReviewsScreen.tsx   # Agent tabs + trade-offs
│   ├── ConsensusDecisionScreen.tsx   # Executive Recommendation hub
│   ├── ArchitectureScreen.tsx        # Architecture Playground
│   ├── RoadmapScreen.tsx             # 5-phase timeline
│   └── SummaryScreen.tsx             # Executive Summary + Digital Twin
├── data/
│   ├── agentDefinitions.ts           # 6 agents metadata
│   ├── demoScenarios.ts              # 3 pre-filled scenarios
│   ├── mockData.ts                   # Reviews, consensus, roadmaps, summaries
│   ├── mockStrategic.ts              # Alternatives, matrix, trade-offs, impact
│   ├── mockAdvanced.ts               # Well-Architected, future projection, war room
│   └── mockWhatIf.ts                 # What-If scenario reactions
├── types/
│   └── index.ts                      # All TypeScript interfaces
└── styles/
    └── theme.ts                      # Design tokens
```

---

## 4. Feature Inventory

### Screen Flow (8 screens)

```
Landing → Challenge Input → Board Activation → Specialist Reviews →
Executive Recommendation → Architecture Playground → Roadmap → Executive Summary
```

### Feature Map

| # | Feature | Screen | Impact |
|---|---------|--------|--------|
| 1 | Professional Landing | Landing | First impression |
| 2 | 3 Demo Scenarios with auto-fill | Challenge Input | Demo speed |
| 3 | Multi-Agent Factory Animation (12s) | Board Activation | WOW moment |
| 4 | Communication Feed (real-time) | Board Activation | Transparency |
| 5 | Consensus Achieved overlay | Board Activation | Emotional payoff |
| 6 | Specialist Reviews + Tabs | Specialist Reviews | Expert depth |
| 7 | Agent Trade-offs / Disagreements | Specialist Reviews | Realistic tension |
| 8 | Decision Simulator (5 controls) | Executive Recommendation | Interactivity |
| 9 | What-If Simulator (4 scenarios) | Executive Recommendation | Business simulation |
| 10 | Strategic Alternatives (3 options) | Executive Recommendation | Decision comparison |
| 11 | Decision Matrix (6 criteria × 3 options) | Executive Recommendation | Quantified analysis |
| 12 | Cost vs Value Map (2D visual) | Executive Recommendation | Executive visual |
| 13 | AWS Well-Architected Assessment | Executive Recommendation | AWS credibility |
| 14 | Board War Room transcript | Executive Recommendation | Expert debate |
| 15 | Executive Board Simulation | Executive Recommendation | Pitch moment |
| 16 | Digital Twin preview | Executive Recommendation | Future projection |
| 17 | Business Impact Strip | Executive Recommendation + Summary | Business metrics |
| 18 | Architecture Playground (interactive) | Architecture | Component exploration |
| 19 | Service Toggle (enable/disable) | Architecture | Architecture simulation |
| 20 | Architecture Impact Scores | Architecture | Live architecture health |
| 21 | 5-Phase Implementation Roadmap | Roadmap | Actionable plan |
| 22 | Future State Projection / Digital Twin | Executive Summary | 12-month evolution |
| 23 | Exportable Deliverables (6 artifacts) | Executive Summary | Client-ready outputs |
| 24 | Nuevo Análisis (reset) | Executive Summary | Demo restart |

---

## 5. Virtual Specialist Agents

| Agent | Domain | Color | Focus |
|-------|--------|-------|-------|
| Cloud Architect | AWS Architecture | Blue #3B82F6 | Scalability, availability, services |
| AI Specialist | Artificial Intelligence | Purple #8B5CF6 | Bedrock, GenAI, models, RAG |
| Automation Specialist | Process Automation | Cyan #06B6D4 | Workflows, RPA, quick wins |
| Security Specialist | Security & Compliance | Red #EF4444 | IAM, encryption, compliance, risks |
| FinOps Specialist | Cost Optimization | Amber #F59E0B | ROI, costs, savings, efficiency |
| Delivery Manager | Project Delivery | Green #10B981 | Phases, roadmap, dependencies |

Plus: **Consensus Engine** — consolidates all perspectives into a unified decision.

---

## 6. Demo Scenarios

### Scenario 1: TransLogix — Logistics Automation
- **Challenge:** 5,000+ tickets/month processed manually
- **Pain:** 48-72h response time, 15% classification errors
- **Recommendation:** Serverless Intelligent Ticketing (Bedrock + Step Functions + Textract)
- **Impact:** 94% cost reduction (€564K/year), 70% faster processing

### Scenario 2: NovaBank — Financial GenAI
- **Challenge:** Legal team overwhelmed with 200 internal queries/week
- **Pain:** 3-day response time, teams blocked waiting for answers
- **Recommendation:** Regulated AI Assistant (Bedrock + RAG + Guardrails + VPC isolation)
- **Impact:** 50% load reduction on legal team, seconds vs days response

### Scenario 3: MegaShop — Retail Modernization
- **Challenge:** Monolith Java on-premise crashing during Black Friday
- **Pain:** €2M revenue lost from outages, manual deploys with 2h downtime
- **Recommendation:** Strangler Fig → Microservices (ECS Fargate + CI/CD + Auto Scaling)
- **Impact:** 99.9% availability, 40% cost reduction (€1.1M/year)

---

## 7. Interactive Features — Detail

### 7.1 Decision Simulator

5 controls that recalculate the Decision Matrix in real-time:

| Control | Options |
|---------|---------|
| Budget | Low / Mid / High |
| Priority | Speed / Security / Cost / Scale / Innovation |
| Risk Tolerance | Low / Medium / High |
| Time-to-Market | 4 weeks / 8 weeks / 12+ weeks |
| Cloud Maturity | Basic / Intermediate / Advanced |

**How it works:** Each control applies score adjustments to the 6 criteria × 3 alternatives matrix. The winner is recalculated. If the recommendation changes, a visual banner shows the new pick.

### 7.2 What-If Simulator

4 business disruption scenarios:

| What-If | Effect |
|---------|--------|
| 💰 Budget -60% | FinOps dominant. Shifts to low-cost option. Delays AI workloads. |
| 🔒 Security First | Security dominant. Adds audit trails, encryption. Extends timeline. |
| 🚀 Launch 4 weeks | Delivery dominant. MVP rules-only. GenAI deferred to phase 2. |
| 🚫 No Bedrock | AI Specialist reacts. Switches to Textract + Comprehend + Lambda rules. |

Each What-If triggers:
- Agent reaction message (War Room style)
- Recommendation shift indicator
- Digital Twin projection adjustment
- Architecture component highlighting

### 7.3 Architecture Playground

- Click any component → see why it was selected, benefits, risks, alternatives
- Hover → toggle button appears (✕ to disable, ✓ to re-enable)
- Disable a service → see impact on architecture health scores
- Connected services highlight when one is selected
- 4 live scores: Resilience, Cost Efficiency, Security, Speed

### 7.4 Digital Twin / Future State Projection

4-milestone timeline: Month 0 → 3 → 6 → 12

Per milestone shows:
- Automation level (% with animated bar)
- Monthly operational cost
- Processing/response time
- Risk level
- Maturity label

Adapts based on active What-If scenario.

---

## 8. Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| Cloud Blue | #3B82F6 | Primary actions, links |
| Tech Cyan | #06B6D4 | Accents, data flow, active states |
| Success Green | #10B981 | Completed, positive |
| Risk Red | #EF4444 | Alerts, high risk |
| Warning Amber | #F59E0B | Medium risk, caution |
| AWS Orange | #FF9900 | AWS service elements |
| BG Primary | #0F172A | Deepest background |
| BG Secondary | #1E293B | Card backgrounds |
| BG Tertiary | #334155 | Borders, dividers |
| Text Primary | #F8FAFC | Headings |
| Text Secondary | #CBD5E1 | Body text |
| Text Muted | #64748B | Labels, timestamps |

### Typography

- **Primary:** Inter (300-800 weights)
- **Monospace:** JetBrains Mono (communication feed)
- **Scale:** 3rem (hero) → 2.25rem (h1) → 1.5rem (h2) → 1rem (body) → 0.875rem (small) → 0.75rem (micro)

### Animation Principles

- Screen transitions: 300ms fade + slide
- Agent glow: 400ms ease-out
- Packet travel: 1.2s linear along SVG paths
- Pulse loops: 1.5s infinite ease-in-out
- Feed messages: 300ms ease-out
- Stagger children: 100ms offset

---

## 9. Board Activation — Technical Deep Dive

The centerpiece of the demo. 12-second choreographed animation.

### Timeline

| Time | Event |
|------|-------|
| 0-500ms | Screen loads, agents in "Waiting" state |
| 500ms | Cloud Architect activates → Analyzing |
| 1200ms | AI Specialist activates |
| 2000ms | Automation Specialist activates |
| 2800ms | Security Specialist activates |
| 3500ms | FinOps Specialist activates |
| 4200ms | Delivery Manager activates |
| 4000-8000ms | Agents share insights, connection lines glow |
| 8000ms | All agents → Completed |
| 8500ms | Convergence animation (packets to center) |
| 9500ms | Consensus Engine processing (rotating rings) |
| 10500ms | Consensus complete → green burst |
| 11000ms | "Consenso Alcanzado" overlay + "Ver resultados" button |

### Visual Elements

- **6 Agent Workstations:** Hexagonal layout around central core
- **Consensus Engine Core:** 3 concentric animated rings, color shift on completion
- **Connection Lines:** SVG paths with traveling dot particles
- **Communication Feed:** Right panel, 12+ messages, auto-scroll, agent-colored
- **State transitions:** Waiting (dim) → Analyzing (pulse cyan) → Sharing (glow) → Completed (green check)

### Architecture

```
BoardActivationScreen
├── useEffect (RAF loop for timing)
├── agentStates: Record<AgentId, AnimationState>
├── feedMessages: FeedMessage[] (filtered by elapsed time)
├── AgentWorkstation × 6 (absolute positioned, hexagonal)
├── ConsensusEngineCore (center)
├── ConnectionLines (SVG overlay)
├── CommunicationFeed (right panel)
└── "Consenso Alcanzado" AnimatePresence overlay
```

---

## 10. Data Architecture

All data is static TypeScript. No runtime generation.

### MockResults Interface (per scenario)

```typescript
interface MockResults {
  agentReviews: AgentReview[];           // 6 per scenario
  consensus: ConsensusDecision;          // 1 per scenario
  roadmap: RoadmapPhase[];               // 5 phases per scenario
  summary: ExecutiveSummary;             // 1 per scenario
  animationMessages: FeedMessage[];      // 12+ per scenario
  strategicAlternatives: StrategicAlternative[]; // 3 per scenario
  decisionMatrix: DecisionMatrix;        // 6 criteria × 3 alternatives
  tradeoffs: Tradeoff[];                 // 3-4 per scenario
  businessImpact: BusinessImpact;        // 1 per scenario
  architectureDetails: Record<string, ArchitectureComponentDetail>; // 10 components
  wellArchitected: WellArchitectedScores; // 6 pillars × 2 states
  futureProjection: FutureProjectionMilestone[]; // 4 milestones
  costValueMap: CostValuePoint[];        // 3 coordinates
  warRoom: WarRoomMessage[];             // 6 messages
}
```

### Total Mock Data Volume

- 18 Agent Reviews (6 per scenario × 3)
- 3 Consensus Decisions
- 15 Roadmap Phases
- 3 Executive Summaries
- 36+ Animation Messages
- 9 Strategic Alternatives
- 3 Decision Matrices
- 11 Trade-offs
- 3 Business Impact assessments
- 10 Architecture Component Details (shared)
- 3 Well-Architected Assessments
- 12 Future Projection Milestones
- 9 Cost-Value Map coordinates
- 18 War Room Messages
- 4 What-If Scenario Reactions

---

## 11. How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

**Requirements:** Node.js 18+, npm 9+

**Demo flow:**
1. Open http://localhost:5173
2. Click "Iniciar análisis"
3. Click any demo scenario button (e.g., "Logística — Automatización")
4. Click "Activar Board de Especialistas"
5. Watch the 12-second Multi-Agent Factory animation
6. Click "Ver resultados"
7. Navigate through tabs: Recomendación → Alternativas → Matrix → Well-Architected
8. Test Decision Simulator and What-If buttons
9. Continue to Architecture Playground (try disabling Bedrock)
10. Continue to Roadmap → Executive Summary (see Digital Twin + Deliverables)

---

## 12. Deployment

The app builds to a static bundle (dist/ folder). Deploy to any static host:

- **Vercel:** `npx vercel --prod`
- **Netlify:** Drag dist/ folder to Netlify
- **AWS S3 + CloudFront:** Upload dist/ to S3, serve via CloudFront
- **GitHub Pages:** Push dist/ to gh-pages branch

No environment variables needed. No server required.

---

## 13. What Makes This Different

| Feature | ChatGPT | Cloud Decision Board |
|---------|---------|---------------------|
| Multiple alternatives | ❌ Single answer | ✅ 3 options compared |
| Decision matrix | ❌ | ✅ 6 criteria scored |
| Real-time simulation | ❌ | ✅ Change priorities, see impact |
| What-If scenarios | ❌ | ✅ Test business disruptions |
| Agent disagreements | ❌ | ✅ Realistic tension + resolution |
| Architecture explanation | ❌ | ✅ Per-component justification |
| Service toggle simulation | ❌ | ✅ Disable services, see impact |
| Well-Architected assessment | ❌ | ✅ 6 pillar current → target |
| Future projection | ❌ | ✅ 12-month Digital Twin |
| Exportable deliverables | ❌ | ✅ 6 client-ready artifacts |
| Visual multi-agent process | ❌ | ✅ Board Activation animation |
| Executive presentation mode | ❌ | ✅ Board Simulation + confidence |

---

## 14. Future Roadmap (Post-Hackathon)

If this becomes a real product:

| Phase | Feature | Timeline |
|-------|---------|----------|
| 1 | Connect to Amazon Bedrock for real agent reasoning | 4 weeks |
| 2 | Multi-model agent orchestration (Claude, Titan, Llama) | 4 weeks |
| 3 | User authentication + project persistence (Cognito + DynamoDB) | 3 weeks |
| 4 | PDF export of all deliverables | 2 weeks |
| 5 | Custom agent configuration (add/remove specialists) | 3 weeks |
| 6 | Integration with AWS Service Catalog | 4 weeks |
| 7 | Real-time pricing estimation (AWS Pricing API) | 3 weeks |
| 8 | Team collaboration features | 4 weeks |

---

## 15. Team Credits

Built during Any2Cloud Internal Hackathon 2025.

**Product concept:** Cloud consulting augmented with multi-agent AI.
**Tech stack:** React + Vite + Tailwind + Framer Motion.
**Total bundle size:** 140KB gzipped.
**Total development time:** ~20 hours.
**Lines of code:** ~4,000 (TypeScript + TSX).
**External dependencies:** 4 (react, framer-motion, tailwindcss, lucide-react).

---

*Cloud Decision Board — Powered by Any2Cloud*
*"An executive cloud decision room powered by AI."*
