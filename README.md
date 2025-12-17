# Frontend Interview OS

A Frontend Interview Operating System that lets candidates practice judgment in realistic scenarios and lets interviewers see how they think, not just what they know.

## Product Vision

Every interaction produces an explicit trail of **decisions → consequences → signals**, making interviews less opaque and more about real tradeoffs.

## Features

### For Candidates
- 🎯 **Real Scenarios**: Face realistic frontend challenges covering performance, accessibility, architecture, state management, and more
- ⚖️ **Tradeoff Analysis**: Every decision shows consequences across multiple dimensions (performance, maintainability, UX, etc.)
- 💭 **Reasoning Capture**: Explain your thought process for each decision
- 📊 **Decision Trail**: See how your choices generated specific signals about your technical judgment

### For Interviewers
- 🔍 **Deep Insights**: View candidate decision trails with AI-generated insights
- 📈 **Signal Analysis**: See patterns in candidate's strengths and growth areas
- 💬 **Interview Probes**: Get suggested questions to explore candidate's thinking deeper
- 📊 **Comprehensive Dashboard**: Analyze decisions, consequences, and signals in detail

## How It Works

1. **Candidate Experience**
   - Choose realistic scenarios from common frontend challenges
   - Make decisions considering various tradeoffs
   - Provide rationale for choices
   - See consequences of each decision
   - Generate explicit signals about technical judgment

2. **Interviewer View**
   - Review candidate's complete decision trail
   - See AI-generated insights and patterns
   - View signal distribution across categories
   - Access detailed breakdowns of each decision
   - Get suggested probing questions

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yogeshu/FrontEndOS.git
cd FrontEndOS

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Project Structure

```
FrontEndOS/
├── app/                      # Next.js app directory
│   ├── candidate/           # Candidate experience
│   │   └── results/        # Results page
│   ├── interviewer/        # Interviewer dashboard
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/              # Reusable React components
├── lib/                     # Utility functions and data
│   ├── scenarios.ts        # Scenario definitions
│   └── trail-analysis.ts   # Analysis utilities
├── types/                   # TypeScript type definitions
│   └── index.ts            # Core domain types
└── public/                  # Static assets
```

## Core Concepts

### Scenarios
Realistic frontend challenges that candidates face in real-world projects. Each scenario includes:
- Context and background
- Category (performance, accessibility, architecture, etc.)
- Multiple decision points
- Difficulty level

### Decisions
Individual choices within scenarios where candidates must select an approach. Each decision:
- Presents multiple options
- Shows consequences of each choice
- Generates signals about candidate thinking

### Consequences
The real-world impacts of each decision across multiple dimensions:
- Performance
- Maintainability
- Scalability
- User Experience
- Developer Experience
- Accessibility
- Security
- Cost

### Signals
Indicators about a candidate's technical judgment, categorized by:
- **Type**: Positive, Negative, or Neutral
- **Strength**: Weak, Moderate, or Strong
- **Category**: Problem Solving, Technical Knowledge, Architecture Thinking, etc.

### Decision Trail
The complete path of a candidate's choices through scenarios, creating an explicit record of:
- Which options they selected
- Their rationale
- Consequences revealed
- Signals generated

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: React Hooks + localStorage
- **Deployment**: Vercel-ready

## Scenario Categories

Current scenarios cover:
- ⚡ Performance Optimization
- ♿ Accessibility
- 🏗️ Architecture & State Management
- 🎨 Styling Solutions
- 🧪 Testing Strategies
- 🔒 Security Considerations
- 👤 User Experience

## Contributing

Contributions are welcome! To add new scenarios:

1. Define the scenario in `lib/scenarios.ts`
2. Include realistic context and multiple decisions
3. Specify consequences with appropriate severity
4. Define signals that help interviewers understand candidate thinking
5. Test the scenario flow

## License

ISC

## Product Philosophy

This system embodies a specific philosophy about technical interviews:

1. **Judgment Over Knowledge**: We care more about how candidates think through tradeoffs than memorized facts
2. **Explicit Over Implicit**: Every decision creates visible signals rather than relying on interviewer intuition
3. **Realistic Over Contrived**: Scenarios mirror actual frontend challenges, not algorithm puzzles
4. **Process Over Outcome**: The decision trail reveals thinking process, not just final answers
5. **Practice Makes Better**: Candidates can practice and improve their judgment skills

## Acknowledgments

Built with the belief that interviews should be less opaque and more about understanding how candidates navigate real-world tradeoffs.