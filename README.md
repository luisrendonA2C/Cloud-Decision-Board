# ☁️ Cloud Decision Board

**Virtual AWS Advisory Team** — Un comité virtual de especialistas AWS que analiza desafíos empresariales y genera recomendaciones estratégicas mediante simulación de consenso multi-agente.

> 🏆 Proyecto construido en hackathon de 2 días. El foco principal es la experiencia visual y la animación del Board Activation.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0050?logo=framer)

---

## 🎯 Concepto

Un usuario describe un problema de negocio y el sistema activa un **board de 6 especialistas virtuales** que analizan el desafío desde perspectivas complementarias, produciendo:

1. Diagnóstico individual por especialista
2. Decisión consensuada con scores cuantificados
3. Arquitectura AWS propuesta
4. Roadmap de implementación por fases
5. Resumen ejecutivo exportable

**No hay backend, no hay APIs, no hay base de datos.** Todo el dato es mock estático en TypeScript. La aplicación es 100% frontend.

---

## 🚀 Quick Start

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview

# Lint
npm run lint
```

---

## 🧭 Flujo de Pantallas (8 screens secuenciales)

| # | Pantalla | Descripción |
|---|----------|-------------|
| 1 | **Landing** | Hero page con beneficios y CTA |
| 2 | **Challenge Input** | Formulario + 3 escenarios demo pre-cargados |
| 3 | **Board Activation** | 🌟 Animación hero — activación de agentes en hexágono con packets, conexiones SVG y feed en tiempo real (12s) |
| 4 | **Specialist Reviews** | Tabs con diagnóstico individual de cada agente |
| 5 | **Consensus Decision** | Recomendación unificada con gauges de score (impacto, complejidad, riesgo, prioridad) |
| 6 | **Architecture** | Diagrama de 3 tiers (Client → Processing → Data) con servicios AWS |
| 7 | **Roadmap** | Timeline de fases con entregables y riesgos |
| 8 | **Summary** | Resumen ejecutivo con exportación a HTML y JSON |

La navegación es **secuencial obligatoria** (no se puede saltar adelante sin completar), con soporte de teclado (`←` `→` y teclas `1-8` para pantallas ya visitadas).

---

## 🤖 Los 6 Agentes Virtuales

| Agente | Rol | Foco |
|--------|-----|------|
| 🔵 Cloud Architect | Arquitectura AWS | Escalabilidad, disponibilidad, servicios |
| 🟣 AI Specialist | Inteligencia Artificial | Bedrock, modelos fundacionales, RAG |
| 🔷 Automation Specialist | Automatización | Workflows, RPA, quick wins |
| 🔴 Security Specialist | Seguridad | Riesgos, compliance, cifrado |
| 🟡 FinOps Specialist | Optimización de Costes | ROI, pay-per-use, savings |
| 🟢 Delivery Manager | Gestión de Entrega | Fases, roadmap, dependencias |

---

## 🎬 Board Activation (Hero Screen)

La pantalla estrella del proyecto. Animación de 12 segundos que simula:

- **Hexagonal layout** — 6 agentes posicionados en hexágono alrededor del core
- **Challenge Packets** — datos viajando del centro a cada agente (SVG animado)
- **Agent state machine** — `waiting → analyzing → sharing-insight → completed`
- **Insight Packets** — comunicación inter-agente con pathlines
- **Connection lines** — líneas SVG con glow activo/inactivo
- **Communication Feed** — panel lateral con mensajes en tiempo real
- **Consensus Engine Core** — hub central que se activa al final
- **Progress bar** — barra animada con timestamp

Orquestado con `requestAnimationFrame` y timeline declarativo por agente.

---

## 📁 Estructura del Proyecto

```
src/
├── App.tsx                         # Root con NavigationProvider + ScreenRouter + keyboard nav
├── contexts/
│   └── NavigationContext.tsx        # State machine (useReducer) para navegación secuencial
├── screens/                        # 8 pantallas, una por archivo
│   ├── LandingScreen.tsx
│   ├── ChallengeInputScreen.tsx
│   ├── BoardActivationScreen.tsx   # ~250 líneas, el más complejo
│   ├── SpecialistReviewsScreen.tsx
│   ├── ConsensusDecisionScreen.tsx
│   ├── ArchitectureScreen.tsx
│   ├── RoadmapScreen.tsx
│   └── SummaryScreen.tsx           # Incluye generación de HTML/JSON export
├── components/
│   └── board-activation/           # Sub-componentes de la animación hero
│       ├── AgentWorkstation.tsx
│       ├── ConsensusEngineCore.tsx
│       ├── ConnectionLines.tsx
│       ├── ChallengePacket.tsx
│       ├── InsightPacket.tsx
│       └── CommunicationFeed.tsx
├── data/
│   ├── agentDefinitions.ts         # Metadata de los 6 agentes
│   ├── demoScenarios.ts            # 3 escenarios pre-definidos (logística, finanzas, retail)
│   └── mockData.ts                 # Reviews, consenso, roadmap y mensajes por escenario
├── types/
│   └── index.ts                    # Todas las interfaces TypeScript
├── styles/
│   └── theme.ts                    # Design tokens (colores + timing de animaciones)
└── components/layout/
    └── ProgressIndicator.tsx        # Barra de progreso de 8 pasos
```

---

## 🎨 Design System

- **Dark mode only** — fondo `#0F172A`, superficies en `#1E293B`
- **Palette**: Cloud Blue (`#3B82F6`), Tech Cyan (`#06B6D4`), Success Green (`#10B981`), Risk Red, Warning Amber, AWS Orange
- **Cada agente tiene color único** asignado consistentemente en todo el UI
- **Animaciones**: Framer Motion para transiciones de pantalla, hover states, stagger reveals
- **Tipografía**: System fonts via Tailwind
- **Responsive**: Grid layouts adaptivos, funcional en desktop y tablet

---

## 📊 Escenarios Demo Incluidos

| Escenario | Empresa | Tipo | Desafío |
|-----------|---------|------|---------|
| Logística — Automatización | TransLogix | `automation` | Automatizar 5K tickets/mes y documentos aduaneros |
| Financiera — IA Generativa | NovaBank | `generative-ai` | Asistente IA interno con compliance PCI-DSS/SOX |
| Retail — Modernización | MegaShop | `modernization` | Migrar monolito Java a microservicios AWS |

Cada escenario tiene datos mock completos: 6 reviews de agentes, consenso, roadmap de 5 fases y resumen ejecutivo.

---

## 🔑 Decisiones Técnicas

| Decisión | Razón |
|----------|-------|
| Sin React Router | Navegación secuencial simple → `useReducer` en Context basta |
| Mock data estático | Hackathon de 2 días, sin tiempo para backend |
| `requestAnimationFrame` para la animación | Control preciso de timing, 60fps, timeline declarativo |
| SVG para packets/conexiones | Escalabilidad vectorial, animación nativa con Framer Motion |
| Exportación client-side (Blob + `<a>`) | Sin servidor, generación directa en el browser |
| Tailwind 4 con custom colors | Design tokens en CSS variables, dark mode nativo |
| TypeScript strict | Type-safety total para facilitar iteración rápida |

---

## 📤 Exportación

Desde la pantalla de **Resumen Ejecutivo**, el usuario puede:

- **Exportar HTML** — Informe visual standalone con estilos inline (dark mode), imprimible
- **Exportar JSON** — Datos estructurados con challenge, reviews, consenso, roadmap y summary

Los archivos se nombran automáticamente: `CloudDecisionBoard_{Empresa}_{fecha}.{ext}`

---

## ⌨️ Atajos de Teclado

| Tecla | Acción |
|-------|--------|
| `→` | Avanzar pantalla (si desbloqueada) |
| `←` | Retroceder pantalla |
| `Esc` | Retroceder |
| `1-8` | Ir a pantalla N (si ya visitada) |

---

## 🛠️ Tech Stack

| Capa | Tecnología | Versión |
|------|-----------|---------|
| UI | React | 19.2 |
| Build | Vite | 8.0 |
| Language | TypeScript | 6.0 (strict) |
| Styling | Tailwind CSS | 4.3 |
| Animation | Framer Motion | 12.40 |
| Icons | Lucide React | 1.17 |
| Lint | ESLint | 10.3 |

---

## 📝 Notas

- UI en **español** (títulos, botones, labels, contenido mock)
- **No hay autenticación**, base de datos, ni llamadas de red
- El proyecto es un **MVP conceptual** — demuestra cómo se vería un sistema multi-agente real
- En una versión productiva, el mock data se reemplazaría por llamadas a Amazon Bedrock con agentes especializados
