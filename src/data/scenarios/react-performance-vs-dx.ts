/**
 * Scenario: React Performance vs Developer Experience
 * 
 * A senior frontend engineer must navigate performance optimization pressure
 * while balancing developer experience, technical debt, and stakeholder demands.
 */

import { Scenario, Signal, Verdict } from '@/engine/types';
import { SIGNALS, aggregateSignalsByMetaSkill } from '@/engine/signals';

export const reactPerformanceVsDxScenario: Scenario = {
  id: 'react-performance-vs-dx',
  title: 'React Performance vs Developer Experience',
  domain: 'React / Performance Optimization',
  introBrief: `You're a senior frontend engineer at a B2B SaaS company. Your team maintains a complex React dashboard used by enterprise clients. Last week, your largest customer (40% of revenue) complained about "sluggish performance" during a QBR. The CEO forwarded the feedback with "Can we fix this ASAP?"

Your product manager wants a fix shipped this week. Your tech lead is concerned about accumulating more technical debt. The dashboard has 50+ components, many rendering unnecessarily, but the codebase has no performance monitoring and minimal test coverage.

You have 3 days before the next customer sync.`,
  stakeholders: [
    'CEO - Wants customer satisfaction, doesn\'t understand technical nuance',
    'Product Manager (Sarah) - Focused on shipping fast, measured on delivery velocity',
    'Tech Lead (James) - Concerned about code quality and maintainability',
    'Customer Success - Fielding complaints, needs a story to tell the client',
  ],
  constraints: [
    'Limited to 3 days of work',
    'No dedicated QA resources available',
    'Team is mid-sprint on another feature',
    'No existing performance benchmarks or monitoring',
  ],
  decisionPoints: [
    {
      id: 'initial-approach',
      brief: 'How do you approach this performance issue?',
      context: 'Sarah (PM) scheduled a 30-minute kickoff meeting. She wants to know your plan and when the fix will be ready. James mentioned in Slack: "We should instrument first, not guess."',
      pressure: 'High stakeholder visibility. CEO is watching. Customer sync in 3 days.',
      decisions: [
        {
          id: 'quick-memo',
          text: 'Add React.memo() to all major components and ship it',
          context: 'Fastest path to "performance improvement." Shows quick action to stakeholders.',
          consequences: [
            {
              id: 'memo-immediate',
              description: 'Code changes ready in 4 hours. Can demo "fix" to stakeholders tomorrow.',
              impact: 'immediate',
            },
            {
              id: 'memo-short',
              description: 'Unknown if this actually solves the customer\'s issue. No measurement of impact.',
              impact: 'short-term',
            },
            {
              id: 'memo-long',
              description: 'Team builds habit of performance theater instead of real optimization.',
              impact: 'long-term',
            },
          ],
          signals: [
            SIGNALS.OPTIMIZES_PREMATURELY,
            SIGNALS.MISSES_RISKS,
            SIGNALS.SHALLOW_SOLUTION,
          ],
          leadsTo: 'memo-followup',
        },
        {
          id: 'instrument-first',
          text: 'Spend day 1 adding performance monitoring, then optimize based on data',
          context: 'Aligns with James\'s suggestion. Provides measurement capability for future.',
          consequences: [
            {
              id: 'instrument-immediate',
              description: 'No visible "fix" for stakeholders on day 1. Sarah will be anxious.',
              impact: 'immediate',
            },
            {
              id: 'instrument-short',
              description: 'Clear data on actual bottlenecks by day 2. Can optimize with confidence.',
              impact: 'short-term',
            },
            {
              id: 'instrument-long',
              description: 'Team can measure performance impact of future changes. Prevents regressions.',
              impact: 'long-term',
            },
          ],
          signals: [
            SIGNALS.TECHNICAL_RIGOR,
            SIGNALS.IDENTIFIES_RISKS,
            SIGNALS.PRIORITIZES_IMPACT,
          ],
          leadsTo: 'instrumentation-conflict',
        },
        {
          id: 'talk-to-customer',
          text: 'First, get on a call with the customer to understand what "sluggish" means',
          context: 'Could be network issues, specific workflows, or perception rather than reality.',
          consequences: [
            {
              id: 'customer-immediate',
              description: 'Delays technical work by half a day, but prevents solving wrong problem.',
              impact: 'immediate',
            },
            {
              id: 'customer-short',
              description: 'Customer feels heard. Might reveal the issue is specific to their data volume.',
              impact: 'short-term',
            },
            {
              id: 'customer-long',
              description: 'Sets pattern of validating before optimizing. Builds customer trust.',
              impact: 'long-term',
            },
          ],
          signals: [
            SIGNALS.USER_FOCUSED,
            SIGNALS.IDENTIFIES_RISKS,
            SIGNALS.TAKES_RESPONSIBILITY,
          ],
          leadsTo: 'customer-discovery',
        },
        {
          id: 'pushback-timeline',
          text: 'Tell Sarah the 3-day timeline is unrealistic for a proper fix',
          context: 'Sets realistic expectations but might upset stakeholders.',
          consequences: [
            {
              id: 'pushback-immediate',
              description: 'Sarah escalates to VP of Engineering. You\'re seen as "not being a team player."',
              impact: 'immediate',
            },
            {
              id: 'pushback-short',
              description: 'If you\'re right, you build credibility. If wrong, you\'ve damaged trust.',
              impact: 'short-term',
            },
            {
              id: 'pushback-long',
              description: 'Sets precedent for technical voice in prioritization decisions.',
              impact: 'long-term',
            },
          ],
          signals: [
            SIGNALS.TAKES_RESPONSIBILITY,
            SIGNALS.COMMUNICATES_CLEARLY,
            SIGNALS.LONE_WOLF,
          ],
          leadsTo: 'timeline-negotiation',
        },
      ],
    },
    {
      id: 'instrumentation-conflict',
      brief: 'Day 1 afternoon: Sarah is frustrated you\'re "just adding logging"',
      context: 'You spent the morning adding React DevTools Profiler and custom performance marks. Sarah asks in the team channel: "Do we have a fix yet? Customer call is in 2 days." The CEO reacts with 👀 emoji.',
      pressure: 'Public visibility. Team watching how you handle stakeholder pressure.',
      decisions: [
        {
          id: 'show-data',
          text: 'Share preliminary profiler data showing specific slow components',
          context: 'Use data to justify the approach and show you\'re making progress.',
          consequences: [
            {
              id: 'data-immediate',
              description: 'Sarah sees concrete progress. CEO emoji changes to 👍.',
              impact: 'immediate',
            },
            {
              id: 'data-short',
              description: 'You can now optimize the right things with confidence.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.COMMUNICATES_CLEARLY,
            SIGNALS.TECHNICAL_RIGOR,
            SIGNALS.BUILDS_CONSENSUS,
          ],
          leadsTo: 'optimization-choice',
        },
        {
          id: 'defend-technical',
          text: 'Double down: "This is how professional engineering works"',
          context: 'Educate stakeholders on proper methodology, assert technical authority.',
          consequences: [
            {
              id: 'defend-immediate',
              description: 'Sarah stops pushing but tells James she\'s concerned about your "attitude."',
              impact: 'immediate',
            },
            {
              id: 'defend-short',
              description: 'You get to work properly, but relationship with Sarah is damaged.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.TECHNICAL_RIGOR,
            SIGNALS.UNCLEAR_REASONING,
            SIGNALS.LONE_WOLF,
          ],
          leadsTo: 'optimization-choice',
        },
        {
          id: 'compromise-hybrid',
          text: 'Propose hybrid: Instrument + one quick win optimization in parallel',
          context: 'Find a safe, high-impact optimization from initial profiling while monitoring continues.',
          consequences: [
            {
              id: 'hybrid-immediate',
              description: 'Sarah satisfied with visible progress. Shows flexibility.',
              impact: 'immediate',
            },
            {
              id: 'hybrid-short',
              description: 'You get both measurement and a demonstrable improvement.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.UNDERSTANDS_TRADEOFFS,
            SIGNALS.BUILDS_CONSENSUS,
            SIGNALS.BUSINESS_AWARE,
          ],
          leadsTo: 'optimization-choice',
        },
      ],
    },
    {
      id: 'optimization-choice',
      brief: 'Day 2: Profiler reveals the bottleneck',
      context: 'Data shows a DataTable component re-renders on every parent update, processing 1000+ rows each time. You have three potential fixes, each with different tradeoffs. Customer call is tomorrow morning.',
      pressure: 'Running out of time. Need to ship something that works.',
      decisions: [
        {
          id: 'virtualization',
          text: 'Implement virtual scrolling using react-window',
          context: 'Proper solution. Only renders visible rows. But adds a new dependency and requires refactoring.',
          consequences: [
            {
              id: 'virtual-immediate',
              description: 'Takes 6-8 hours. Risky to ship without QA. Might not finish in time.',
              impact: 'immediate',
            },
            {
              id: 'virtual-short',
              description: 'If it works, dramatic performance improvement. If it breaks, customer call will be awkward.',
              impact: 'short-term',
            },
            {
              id: 'virtual-long',
              description: 'Scales well. Table can now handle much larger datasets.',
              impact: 'long-term',
            },
          ],
          signals: [
            SIGNALS.TECHNICAL_RIGOR,
            SIGNALS.BALANCES_RISK,
            SIGNALS.USER_FOCUSED,
          ],
          leadsTo: 'deployment-strategy',
        },
        {
          id: 'memo-strategic',
          text: 'Add React.memo to DataTable with custom comparison function',
          context: 'Targeted memoization. Prevents unnecessary re-renders without major refactoring.',
          consequences: [
            {
              id: 'memo-strat-immediate',
              description: 'Can implement and test in 2 hours. Low risk, ready for customer call.',
              impact: 'immediate',
            },
            {
              id: 'memo-strat-short',
              description: 'Solid improvement for current data volumes. Doesn\'t future-proof for scale.',
              impact: 'short-term',
            },
            {
              id: 'memo-strat-long',
              description: 'Works now, but will need revisiting when data volumes grow.',
              impact: 'long-term',
            },
          ],
          signals: [
            SIGNALS.UNDERSTANDS_TRADEOFFS,
            SIGNALS.PRIORITIZES_IMPACT,
            SIGNALS.BALANCES_RISK,
          ],
          leadsTo: 'deployment-strategy',
        },
        {
          id: 'pagination',
          text: 'Add pagination to limit rows per page to 50',
          context: 'Sidesteps the performance issue by reducing data volume. Changes UX.',
          consequences: [
            {
              id: 'pagination-immediate',
              description: 'Quick to implement. But requires product approval for UX change.',
              impact: 'immediate',
            },
            {
              id: 'pagination-short',
              description: 'Definitely solves performance, but customers might dislike the change.',
              impact: 'short-term',
            },
            {
              id: 'pagination-long',
              description: 'Sets precedent for solving performance through UX constraints.',
              impact: 'long-term',
            },
          ],
          signals: [
            SIGNALS.BUSINESS_AWARE,
            SIGNALS.SEEKS_INPUT,
            SIGNALS.UNDERSTANDS_TRADEOFFS,
          ],
          leadsTo: 'deployment-strategy',
        },
      ],
    },
    {
      id: 'deployment-strategy',
      brief: 'Day 3: How do you deploy the fix?',
      context: 'Your fix is ready and tested locally. Customer call is in 6 hours. The company uses continuous deployment but has no feature flags. QA is still unavailable.',
      pressure: 'Last chance before customer call. Must balance speed with safety.',
      decisions: [
        {
          id: 'ship-immediately',
          text: 'Deploy directly to production now',
          context: 'Gives maximum time to verify it works before customer call.',
          consequences: [
            {
              id: 'ship-immediate',
              description: 'If something breaks, all customers affected during business hours.',
              impact: 'immediate',
            },
            {
              id: 'ship-short',
              description: 'Customer sees the fix working on the call. Major win if it works.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.MISSES_RISKS,
            SIGNALS.USER_FOCUSED,
          ],
          leadsTo: null,
        },
        {
          id: 'staging-first',
          text: 'Deploy to staging, test thoroughly, then production tonight',
          context: 'After business hours deployment reduces risk to other customers.',
          consequences: [
            {
              id: 'staging-immediate',
              description: 'Can\'t demo the fix on customer call - they\'ll have to trust it\'s coming.',
              impact: 'immediate',
            },
            {
              id: 'staging-short',
              description: 'Lower risk deployment. Shows mature engineering practices.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.IDENTIFIES_RISKS,
            SIGNALS.BALANCES_RISK,
            SIGNALS.TECHNICAL_RIGOR,
          ],
          leadsTo: null,
        },
        {
          id: 'coordinate-release',
          text: 'Coordinate with Customer Success to deploy during the customer call',
          context: 'Deploy while on the call so customer can immediately verify the fix.',
          consequences: [
            {
              id: 'coordinate-immediate',
              description: 'High drama. Customer watches live deployment. Impressive if it works.',
              impact: 'immediate',
            },
            {
              id: 'coordinate-short',
              description: 'If something goes wrong, it\'s embarrassing in front of the customer.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.TAKES_RESPONSIBILITY,
            SIGNALS.USER_FOCUSED,
            SIGNALS.RISK_AVERSE,
          ],
          leadsTo: null,
        },
        {
          id: 'request-delay',
          text: 'Ask to postpone the customer call by 24 hours for proper QA',
          context: 'Prioritize engineering rigor over stakeholder timeline pressure.',
          consequences: [
            {
              id: 'delay-immediate',
              description: 'Customer Success pushes back hard. Customer might be frustrated by delay.',
              impact: 'immediate',
            },
            {
              id: 'delay-short',
              description: 'Extra day allows thorough testing and confident deployment.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.TECHNICAL_RIGOR,
            SIGNALS.IDENTIFIES_RISKS,
            SIGNALS.UNCLEAR_REASONING,
          ],
          leadsTo: null,
        },
      ],
    },
    {
      id: 'memo-followup',
      brief: 'Day 2: The memos didn\'t help',
      context: 'You shipped React.memo() everywhere yesterday. Sarah demoed it to the customer this morning. Customer reports it still feels slow. Now there\'s urgency AND loss of credibility. The CEO asks James: "Do we have the right person on this?"',
      pressure: 'Your judgment is now being questioned. Need to recover.',
      decisions: [
        {
          id: 'admit-mistake',
          text: 'Acknowledge the premature optimization and propose data-driven approach',
          context: 'Own the mistake, present a better plan with measurement.',
          consequences: [
            {
              id: 'admit-immediate',
              description: 'Looks bad short-term but shows maturity and self-awareness.',
              impact: 'immediate',
            },
            {
              id: 'admit-short',
              description: 'Can now work properly with restored trust if you execute well.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.TAKES_RESPONSIBILITY,
            SIGNALS.COMMUNICATES_CLEARLY,
            SIGNALS.TECHNICAL_RIGOR,
          ],
          leadsTo: 'recovery-plan',
        },
        {
          id: 'double-down',
          text: 'Argue that the memos did help, customer expectations just need managing',
          context: 'Defend your approach and shift focus to perception vs reality.',
          consequences: [
            {
              id: 'double-immediate',
              description: 'Sarah and James both lose confidence in your judgment.',
              impact: 'immediate',
            },
            {
              id: 'double-short',
              description: 'Problem still not solved. Timeline now even tighter.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.DELEGATES_OWNERSHIP,
            SIGNALS.UNCLEAR_REASONING,
            SIGNALS.MISSES_RISKS,
          ],
          leadsTo: null,
        },
      ],
    },
    {
      id: 'recovery-plan',
      brief: 'Day 2 afternoon: Presenting your recovery plan',
      context: 'You\'ve proposed adding profiling and identified the DataTable issue. Sarah is skeptical but James supports you. You need to rebuild trust through execution.',
      pressure: 'One chance to get this right. Customer call tomorrow.',
      decisions: [
        {
          id: 'conservative-fix',
          text: 'Implement the safest fix (memoization) with thorough testing',
          context: 'Prioritize not making things worse over maximum performance gain.',
          consequences: [
            {
              id: 'conservative-immediate',
              description: 'Can ship confidently tonight. Measurable improvement.',
              impact: 'immediate',
            },
            {
              id: 'conservative-short',
              description: 'Rebuilds trust through reliable execution. Not a home run, but solid.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.BALANCES_RISK,
            SIGNALS.TAKES_RESPONSIBILITY,
            SIGNALS.TECHNICAL_RIGOR,
          ],
          leadsTo: null,
        },
        {
          id: 'aggressive-fix',
          text: 'Go for virtualization to prove you can deliver high-quality work',
          context: 'Swing for the fences to recover credibility with a impressive solution.',
          consequences: [
            {
              id: 'aggressive-immediate',
              description: 'High risk with limited time. Could restore or further damage credibility.',
              impact: 'immediate',
            },
            {
              id: 'aggressive-short',
              description: 'If it works, you\'re a hero. If it fails, you might be reassigned.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.TAKES_RESPONSIBILITY,
            SIGNALS.MISSES_RISKS,
            SIGNALS.TECHNICAL_RIGOR,
          ],
          leadsTo: null,
        },
      ],
    },
    {
      id: 'customer-discovery',
      brief: 'Customer call reveals surprising insight',
      context: 'You got on a call with the customer. Turns out "sluggish" specifically happens when they filter the table, not during general browsing. They\'re running filters on 1000+ rows client-side. The issue is very specific.',
      pressure: 'You now have better information but less time for implementation.',
      decisions: [
        {
          id: 'targeted-filter',
          text: 'Optimize just the filtering logic with debouncing and memoization',
          context: 'Laser-focused fix for the actual problem. Quick and effective.',
          consequences: [
            {
              id: 'targeted-immediate',
              description: 'Can ship tomorrow. Directly addresses customer pain point.',
              impact: 'immediate',
            },
            {
              id: 'targeted-short',
              description: 'Customer is happy. You demonstrated good discovery skills.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.USER_FOCUSED,
            SIGNALS.PRIORITIZES_IMPACT,
            SIGNALS.TECHNICAL_RIGOR,
          ],
          leadsTo: null,
        },
        {
          id: 'broader-optimization',
          text: 'Use this as an opportunity to fix all performance issues you find',
          context: 'You discovered other issues during profiling. Fix them all.',
          consequences: [
            {
              id: 'broader-immediate',
              description: 'Won\'t finish in time for customer call. Over-delivering on wrong timeline.',
              impact: 'immediate',
            },
            {
              id: 'broader-short',
              description: 'Better codebase but frustrated stakeholders. Solved more than asked.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.TECHNICAL_RIGOR,
            SIGNALS.IGNORES_CONSTRAINTS,
            SIGNALS.UNCLEAR_REASONING,
          ],
          leadsTo: null,
        },
      ],
    },
    {
      id: 'timeline-negotiation',
      brief: 'VP of Engineering calls you directly',
      context: 'After you pushed back on the timeline, the VP of Engineering wants to understand your concerns. She asks: "Help me understand why this is hard. What do you need to succeed?"',
      pressure: 'Leadership attention. Opportunity to influence technical culture.',
      decisions: [
        {
          id: 'explain-tradeoffs',
          text: 'Walk through the tradeoffs between speed, quality, and future maintainability',
          context: 'Educate leadership on engineering realities and propose a balanced approach.',
          consequences: [
            {
              id: 'explain-immediate',
              description: 'VP appreciates the clarity. Asks what you can deliver in 3 days with trade-offs explained.',
              impact: 'immediate',
            },
            {
              id: 'explain-short',
              description: 'You get more input into future timelines. Engineering voice is strengthened.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.COMMUNICATES_CLEARLY,
            SIGNALS.UNDERSTANDS_TRADEOFFS,
            SIGNALS.BUILDS_CONSENSUS,
          ],
          leadsTo: 'optimization-choice',
        },
        {
          id: 'ask-resources',
          text: 'Request additional resources (QA support, pair programming help)',
          context: 'Negotiate for what you need to meet the timeline safely.',
          consequences: [
            {
              id: 'resources-immediate',
              description: 'VP can free up one engineer for 2 days. Still tight but more feasible.',
              impact: 'immediate',
            },
            {
              id: 'resources-short',
              description: 'Shows you can work within constraints by asking for what you need.',
              impact: 'short-term',
            },
          ],
          signals: [
            SIGNALS.SEEKS_INPUT,
            SIGNALS.BALANCES_RISK,
            SIGNALS.BUILDS_CONSENSUS,
          ],
          leadsTo: 'optimization-choice',
        },
      ],
    },
  ],
  verdictLogic: (signals: Signal[]): Verdict => {
    const summary = aggregateSignalsByMetaSkill(signals);
    
    // Calculate weighted scores for different aspects
    const judgmentScore = (
      summary.prioritization + 
      summary['risk-awareness'] + 
      summary['product-thinking']
    ) / 3;

    const executionScore = (
      summary['technical-depth'] + 
      summary.ownership
    ) / 2;

    const collaborationScore = (
      summary.communication + 
      summary.collaboration
    ) / 2;

    const overallScore = (judgmentScore * 0.4) + (executionScore * 0.4) + (collaborationScore * 0.2);

    // Determine outcome
    let outcome: Verdict['outcome'];
    if (overallScore >= 1.3) {
      outcome = 'strong-hire';
    } else if (overallScore >= 0.6) {
      outcome = 'hire';
    } else if (overallScore >= 0.2) {
      outcome = 'lean-hire';
    } else if (overallScore >= -0.3) {
      outcome = 'lean-no-hire';
    } else {
      outcome = 'no-hire';
    }

    // Build strengths and concerns
    const strengths: string[] = [];
    const concerns: string[] = [];

    if (judgmentScore > 0.8) {
      strengths.push('Excellent judgment under pressure - balanced technical rigor with business needs');
    } else if (judgmentScore < -0.3) {
      concerns.push('Struggled to balance competing priorities and assess tradeoffs');
    }

    if (executionScore > 0.8) {
      strengths.push('Strong technical execution and ownership mindset');
    } else if (executionScore < -0.3) {
      concerns.push('Technical approach lacked rigor or accountability');
    }

    if (collaborationScore > 0.6) {
      strengths.push('Communicated effectively and built consensus with stakeholders');
    } else if (collaborationScore < -0.2) {
      concerns.push('Communication gaps or insufficient stakeholder collaboration');
    }

    // Specific signal analysis
    const hasRiskAwareness = signals.some(s => s.id === 'identifies-risks');
    const hasUserFocus = signals.some(s => s.id === 'user-focused');
    const hasPrematureOptimization = signals.some(s => s.id === 'optimizes-prematurely');
    const hasTechnicalRigor = signals.some(s => s.id === 'technical-rigor');

    if (hasUserFocus && hasRiskAwareness) {
      strengths.push('Customer-focused with strong risk management');
    }

    if (hasPrematureOptimization) {
      concerns.push('Tendency to jump to solutions without proper investigation');
    }

    if (hasTechnicalRigor && hasRiskAwareness) {
      strengths.push('Methodical approach to problem-solving');
    }

    // Generate reasoning
    let reasoning = '';
    
    if (outcome === 'strong-hire') {
      reasoning = 'Demonstrated exceptional judgment navigating a realistic senior-level scenario. ';
      reasoning += 'Balanced technical excellence with business context and stakeholder management. ';
      reasoning += 'The candidate showed they can handle ambiguity, pressure, and competing priorities - ';
      reasoning += 'exactly what we need in senior engineers.';
    } else if (outcome === 'hire') {
      reasoning = 'Solid performance with good judgment in most areas. ';
      reasoning += 'Showed ability to navigate tradeoffs and work with stakeholders. ';
      if (concerns.length > 0) {
        reasoning += 'Some areas for growth, but overall demonstrates senior-level thinking.';
      } else {
        reasoning += 'Would be a good addition to the team.';
      }
    } else if (outcome === 'lean-hire') {
      reasoning = 'Mixed results. Showed some good instincts but also some concerning gaps. ';
      reasoning += 'Might succeed with strong mentorship and clear guidance. ';
      reasoning += 'Consider for roles with more structured decision-making or less ambiguity.';
    } else if (outcome === 'lean-no-hire') {
      reasoning = 'Significant concerns about judgment and approach. ';
      reasoning += 'Made decisions that suggest gaps in senior-level thinking. ';
      reasoning += 'May need more experience before handling this level of responsibility.';
    } else {
      reasoning = 'Made multiple poor judgment calls that would be problematic in a senior role. ';
      reasoning += 'Lacked the risk awareness, prioritization skills, or technical rigor needed. ';
      reasoning += 'Not ready for this level.';
    }

    return {
      outcome,
      reasoning,
      strengths,
      concerns,
      signalSummary: summary,
    };
  },
};
