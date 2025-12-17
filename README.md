# FrontEndOS

## Product Vision

> A Frontend Interview Operating System that lets candidates practice judgment in realistic scenarios and lets interviewers see how they think, not just what they know.
>
> Every interaction produces an explicit trail of decisions → consequences → signals, making interviews less opaque and more about real tradeoffs.

**Clear Contrast:**
- **Not:** flashcard prep, question banks, bootcamp-style drills
- **Is:** simulation of interviewer psychology and product tradeoffs under constraints

**Outcome:**
- For candidates: judgment literacy
- For interviewers: portable evidence of judgment

---

## Core Principle: Questions as Judgment Triggers

**Rule:** Questions are triggers for judgment, not units of learning.

If a question can be answered correctly without revealing assumptions, tradeoffs, or prioritization, it must not exist.

**Allowed:**
- Questions embedded inside scenarios
- Questions that create ambiguity, force tradeoffs, or expose risk tolerance

**Forbidden:**
- Standalone question lists
- "What is X?" or "When should you use Y?" style recall questions
- MCQs with right/wrong grading

This principle is non-negotiable. Every interaction must reveal how a candidate thinks, not just what they've memorized.

---

## Technology Stack

- **Next.js 14** (App Router) - Modern React framework
- **React 19** - UI library with latest features
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first styling
- **No backend initially** - Client-side state management
- **JSON/structured data** - Scenario definitions

---

## Project Structure

```
FrontEndOS/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Landing page
│   │   ├── globals.css        # Global styles
│   │   └── scenario/
│   │       └── [id]/
│   │           └── page.tsx   # Scenario player page
│   ├── components/            # React components
│   │   ├── ScenarioPlayer.tsx # Main scenario UI
│   │   ├── DecisionCard.tsx   # Individual decision UI
│   │   ├── SignalDisplay.tsx  # Shows signals/consequences
│   │   └── VerdictScreen.tsx  # Final verdict display
│   ├── engine/                # Decision engine core
│   │   ├── types.ts          # Core types
│   │   ├── decision-engine.ts # Engine logic
│   │   ├── signals.ts        # Signal definitions
│   │   └── index.ts          # Public exports
│   └── data/
│       └── scenarios/         # Scenario definitions
│           ├── index.ts       # Scenario registry
│           └── react-performance-vs-dx.ts # First scenario
├── public/                    # Static assets
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## Milestones

### ✅ Milestone 1 — Decision Engine

A small engine/library that:
- Takes scenario state + decision as input
- Returns updated state + explicit signals and interviewer assumptions
- Barebones inspector UI only
- One domain to start (React performance vs DX tradeoffs)
- Adding new domains must be data-driven, not logic-driven

**Implemented:**
- Core types for scenarios, decisions, signals, and state
- Decision engine with state management
- Signal taxonomy and aggregation
- Pluggable verdict logic

### ✅ Milestone 2 — One Real Scenario

A single playable scenario in the browser:
- Intro brief setting context
- 3–5 decision points with branching paths
- Final interviewer verdict based on accumulated signals
- Feels like a real senior frontend interview loop (ambiguous product pressure, tradeoffs)

**Implemented:**
- "React Performance vs Developer Experience" scenario
- Multiple branching decision paths
- Realistic stakeholder pressure and constraints
- Signal-based verdict system

### 🔜 Milestone 3 — Multi-Domain Expansion

- Add 2-3 more domains (e.g., architecture decisions, team collaboration, technical debt)
- Ensure scenario creation is purely data-driven
- No changes to engine for new domains

### 🔜 Milestone 4 — Enhanced Signal Intelligence

- More sophisticated signal patterns (e.g., consistency over time, red flags)
- Pattern detection across multiple decisions
- Interviewer notes/commentary system

### 🔜 Milestone 5 — Scenario Authoring Tools

- JSON schema validation for scenarios
- Scenario preview and testing tools
- Documentation for scenario authors

### 🔜 Milestone 6 — Polish & Performance

- Animations and transitions
- Mobile responsiveness
- Performance optimization
- Accessibility improvements

### 🔜 Milestone 7 — Community & Distribution

- Open-source the decision engine
- Documentation for contributors
- Example scenarios and templates

---

## What NOT to Build

**Do not include:**
- ❌ Blogs, SEO content, question banks
- ❌ Video explanations or course layers
- ❌ Scores, badges, gamification, streaks
- ❌ Accounts, dashboards, CMS, monetization (initially)
- ❌ Any feature that optimizes for content volume or engagement metrics instead of clarity of judgment

**Why:** These dilute the core value proposition. The product must reward thinking, not memorization. AI cannot trivially replicate judgment under realistic constraints with explicit tradeoffs.

---

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

---

## Creating New Scenarios

Scenarios are data-driven. To create a new scenario:

1. Create a new file in `src/data/scenarios/`
2. Define your scenario following the `Scenario` type
3. Export it and add it to `src/data/scenarios/index.ts`

See `src/data/scenarios/react-performance-vs-dx.ts` for a complete example.

**Key requirements for scenarios:**
- Must present ambiguous situations requiring judgment
- Must have clear stakeholder pressures and constraints
- Decisions must reveal candidate's prioritization and tradeoff thinking
- Signals must map to meta-skills, not just "correct/incorrect"

---

## Design Philosophy

### 1. Clarity Over Cleverness
The UI should be minimal and functional. Every element serves a purpose. No decoration for decoration's sake.

### 2. Judgment Over Knowledge
Every decision point must require weighing tradeoffs. If there's a "right answer," it's the wrong question.

### 3. Transparency Over Mystery
Candidates should understand what signals they're generating and why. No hidden scoring or opaque algorithms.

### 4. Realism Over Abstraction
Scenarios should feel like real work situations, not academic exercises. Include stakeholder pressure, time constraints, incomplete information.

### 5. Growth Over Gatekeeping
The goal is to help candidates develop judgment, not to trick them or make them fail.

---

## Contributing

Contributions are welcome! The project is structured to be extensible through data (scenarios) rather than code changes.

**Areas for contribution:**
- New scenarios in different domains
- Improved signal definitions
- UI/UX enhancements
- Documentation improvements

**Please avoid:**
- Adding gamification features
- Creating question banks or flashcards
- Building monetization or auth systems (without discussion)

---

## License

MIT License - see LICENSE file for details

---

## Strategic Context

This project exists because technical interviews often test memorization instead of judgment. By simulating realistic scenarios with explicit signals, we create a platform that:

1. **For candidates:** Develops judgment literacy through practice
2. **For interviewers:** Provides portable evidence of how candidates think
3. **For the industry:** Raises the bar on what "senior" means

The core defensibility comes from:
- High-quality, realistic scenarios that require genuine judgment
- Transparent signal system that reveals thinking patterns
- Data-driven architecture that scales through content, not features

This is not a content play. It's a judgment training platform.