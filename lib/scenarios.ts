import { Scenario } from '@/types';

export const scenarios: Scenario[] = [
  {
    id: 'perf-001',
    title: 'Optimizing Initial Page Load',
    description: 'Your e-commerce product page loads slowly. Users are experiencing a 3-second wait before seeing content.',
    context: `You're working on a product detail page that fetches:
- Product data (200KB JSON)
- High-resolution images (2MB total)
- Customer reviews (500KB)
- Recommendation engine results (300KB)

Current metrics:
- Time to First Byte: 200ms
- First Contentful Paint: 3.2s
- Time to Interactive: 4.5s
- Bounce rate: 45%`,
    category: 'performance',
    difficulty: 'mid',
    timeEstimate: 5,
    decisions: [
      {
        id: 'perf-001-d1',
        question: 'What should be your first optimization priority?',
        description: 'Consider the impact on user experience and development effort.',
        options: [
          {
            id: 'opt-1',
            text: 'Implement server-side rendering (SSR) for faster initial content',
            consequences: [
              {
                type: 'performance',
                severity: 'high',
                description: 'Faster First Contentful Paint',
                impact: 'FCP improved from 3.2s to 1.1s',
                tradeoffs: [
                  'Increased server load and infrastructure cost',
                  'More complex deployment and caching strategy',
                  'Requires server architecture changes'
                ]
              },
              {
                type: 'maintainability',
                severity: 'medium',
                description: 'Added complexity',
                impact: 'Team needs to manage server-side code',
                tradeoffs: [
                  'Hydration bugs possible',
                  'Different behavior in dev vs production',
                  'State management becomes more complex'
                ]
              }
            ],
            signals: [
              {
                type: 'positive',
                strength: 'strong',
                description: 'Recognizes critical rendering path importance',
                category: 'Performance Thinking'
              },
              {
                type: 'positive',
                strength: 'moderate',
                description: 'Considers architectural solutions',
                category: 'System Design'
              }
            ]
          },
          {
            id: 'opt-2',
            text: 'Lazy load images and below-the-fold content',
            consequences: [
              {
                type: 'performance',
                severity: 'medium',
                description: 'Faster initial load',
                impact: 'Initial bundle size reduced by 60%, FCP: 1.8s',
                tradeoffs: [
                  'Layout shifts possible if not handled carefully',
                  'Delayed content visibility',
                  'SEO considerations for lazy-loaded content'
                ]
              },
              {
                type: 'user-experience',
                severity: 'medium',
                description: 'Progressive content loading',
                impact: 'Users see key content faster',
                tradeoffs: [
                  'Potential for jarring loading experience',
                  'Need placeholder/skeleton UI',
                  'Network requests still happen, just deferred'
                ]
              }
            ],
            signals: [
              {
                type: 'positive',
                strength: 'strong',
                description: 'Practical, incremental improvement approach',
                category: 'Pragmatism'
              },
              {
                type: 'positive',
                strength: 'moderate',
                description: 'Understands quick wins',
                category: 'Prioritization'
              }
            ]
          },
          {
            id: 'opt-3',
            text: 'Compress and optimize images, implement WebP/AVIF',
            consequences: [
              {
                type: 'performance',
                severity: 'high',
                description: 'Significantly reduced payload',
                impact: 'Image size reduced by 70%, saving 1.4MB',
                tradeoffs: [
                  'Need build-time image processing',
                  'Browser compatibility considerations',
                  'Storage requirements for multiple formats'
                ]
              },
              {
                type: 'developer-experience',
                severity: 'low',
                description: 'One-time setup',
                impact: 'Can be automated in build pipeline',
                tradeoffs: [
                  'Initial configuration effort',
                  'CI/CD pipeline modifications',
                  'Need fallback strategies'
                ]
              }
            ],
            signals: [
              {
                type: 'positive',
                strength: 'strong',
                description: 'Addresses root cause (large assets)',
                category: 'Problem Solving'
              },
              {
                type: 'positive',
                strength: 'strong',
                description: 'Modern web standards awareness',
                category: 'Technical Knowledge'
              }
            ]
          },
          {
            id: 'opt-4',
            text: 'Implement aggressive caching and CDN strategy',
            consequences: [
              {
                type: 'performance',
                severity: 'medium',
                description: 'Faster repeat visits',
                impact: 'Return visitors see 0.5s load time',
                tradeoffs: [
                  'No improvement for first-time visitors',
                  'Cache invalidation complexity',
                  'Potential stale content issues'
                ]
              },
              {
                type: 'cost',
                severity: 'medium',
                description: 'CDN costs',
                impact: 'Additional infrastructure expense',
                tradeoffs: [
                  'Monthly CDN fees',
                  'Need monitoring and optimization',
                  'Geographic coverage considerations'
                ]
              }
            ],
            signals: [
              {
                type: 'neutral',
                strength: 'moderate',
                description: 'Valid but incomplete solution',
                category: 'Problem Solving'
              },
              {
                type: 'negative',
                strength: 'weak',
                description: "Doesn't address first-visit problem",
                category: 'Prioritization'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'a11y-001',
    title: 'Building an Accessible Modal Dialog',
    description: 'You need to implement a modal dialog for confirming destructive actions.',
    context: `Requirements:
- Show confirmation before deleting user data
- Must work with keyboard navigation
- Must work with screen readers
- Mobile-friendly
- Part of a design system used across the app`,
    category: 'accessibility',
    difficulty: 'mid',
    timeEstimate: 4,
    decisions: [
      {
        id: 'a11y-001-d1',
        question: 'How do you handle focus management when the modal opens?',
        description: 'Consider keyboard users and screen reader users.',
        options: [
          {
            id: 'opt-1',
            text: 'Automatically focus the first focusable element (the primary button)',
            consequences: [
              {
                type: 'accessibility',
                severity: 'medium',
                description: 'Partial accessibility',
                impact: 'Keyboard users can interact but miss context',
                tradeoffs: [
                  'Screen reader users might miss modal title',
                  'Could accidentally trigger action with spacebar',
                  'Skips important context information'
                ]
              },
              {
                type: 'user-experience',
                severity: 'medium',
                description: 'Risk of accidental actions',
                impact: 'Users might confirm without reading',
                tradeoffs: [
                  'Faster for power users',
                  'Dangerous for destructive actions',
                  'Inconsistent with best practices'
                ]
              }
            ],
            signals: [
              {
                type: 'negative',
                strength: 'moderate',
                description: 'Incomplete accessibility understanding',
                category: 'Accessibility Knowledge'
              },
              {
                type: 'positive',
                strength: 'weak',
                description: 'Recognizes focus management need',
                category: 'Accessibility Awareness'
              }
            ]
          },
          {
            id: 'opt-2',
            text: 'Focus the modal container itself with tabindex="-1" and aria-labelledby',
            consequences: [
              {
                type: 'accessibility',
                severity: 'high',
                description: 'Full WCAG compliance',
                impact: 'Screen readers announce modal title and purpose',
                tradeoffs: [
                  'Requires proper ARIA attributes',
                  'Need to manage focus trap correctly',
                  'More complex implementation'
                ]
              },
              {
                type: 'user-experience',
                severity: 'high',
                description: 'Best practice UX',
                impact: 'All users get full context before acting',
                tradeoffs: [
                  'One extra tab stop before buttons',
                  'Slightly slower interaction',
                  'Better for safety-critical actions'
                ]
              }
            ],
            signals: [
              {
                type: 'positive',
                strength: 'strong',
                description: 'Strong accessibility expertise',
                category: 'Accessibility Knowledge'
              },
              {
                type: 'positive',
                strength: 'strong',
                description: 'Follows ARIA Authoring Practices',
                category: 'Standards Awareness'
              }
            ]
          },
          {
            id: 'opt-3',
            text: 'Focus the close button so users can easily dismiss',
            consequences: [
              {
                type: 'accessibility',
                severity: 'low',
                description: 'Poor accessibility',
                impact: 'Encourages dismissal over reading content',
                tradeoffs: [
                  'Wrong mental model for modal purpose',
                  'Screen reader users confused',
                  'Keyboard users skip content'
                ]
              },
              {
                type: 'user-experience',
                severity: 'medium',
                description: 'Counterintuitive UX',
                impact: 'Users primed to close rather than read',
                tradeoffs: [
                  'Lower completion rate for intended action',
                  'Frustrating for users who want to confirm',
                  'Violates principle of least surprise'
                ]
              }
            ],
            signals: [
              {
                type: 'negative',
                strength: 'strong',
                description: 'Misunderstands modal purpose',
                category: 'UX Understanding'
              },
              {
                type: 'negative',
                strength: 'moderate',
                description: 'Limited accessibility knowledge',
                category: 'Accessibility Knowledge'
              }
            ]
          },
          {
            id: 'opt-4',
            text: 'Use a third-party modal library and accept its defaults',
            consequences: [
              {
                type: 'developer-experience',
                severity: 'low',
                description: 'Quick implementation',
                impact: 'Fast to implement initially',
                tradeoffs: [
                  'Additional bundle size',
                  'Less control over behavior',
                  'Potential accessibility issues unknown'
                ]
              },
              {
                type: 'maintainability',
                severity: 'medium',
                description: 'External dependency',
                impact: 'Reliant on library maintenance',
                tradeoffs: [
                  'Version upgrades needed',
                  'Potential breaking changes',
                  'Must trust library accessibility'
                ]
              }
            ],
            signals: [
              {
                type: 'neutral',
                strength: 'moderate',
                description: 'Pragmatic but unverified approach',
                category: 'Decision Making'
              },
              {
                type: 'negative',
                strength: 'weak',
                description: 'Delegates without validation',
                category: 'Ownership'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'state-001',
    title: 'Managing Complex Form State',
    description: 'You\'re building a multi-step checkout form with validation, auto-save, and error recovery.',
    context: `Form requirements:
- 3 steps: Shipping, Payment, Review
- Real-time validation
- Auto-save to localStorage every 30 seconds
- Resume from where user left off
- Handle network errors gracefully
- Support browser back/forward
- Mobile and desktop`,
    category: 'state-management',
    difficulty: 'senior',
    timeEstimate: 6,
    decisions: [
      {
        id: 'state-001-d1',
        question: 'How do you structure the state management?',
        description: 'Consider complexity, testability, and team familiarity.',
        options: [
          {
            id: 'opt-1',
            text: 'Use React Context API with useReducer',
            consequences: [
              {
                type: 'maintainability',
                severity: 'medium',
                description: 'Standard React patterns',
                impact: 'Team familiar with approach',
                tradeoffs: [
                  'Can get verbose with complex state',
                  'No built-in middleware for side effects',
                  'Manual optimization needed for renders'
                ]
              },
              {
                type: 'performance',
                severity: 'medium',
                description: 'Potential re-render issues',
                impact: 'Context updates can cause unnecessary renders',
                tradeoffs: [
                  'Need to split contexts carefully',
                  'Must memoize components',
                  'Can become complex with multiple contexts'
                ]
              }
            ],
            signals: [
              {
                type: 'positive',
                strength: 'moderate',
                description: 'Uses built-in React patterns',
                category: 'Framework Knowledge'
              },
              {
                type: 'positive',
                strength: 'moderate',
                description: 'No external dependencies',
                category: 'Pragmatism'
              }
            ]
          },
          {
            id: 'opt-2',
            text: 'Implement state machine with XState',
            consequences: [
              {
                type: 'maintainability',
                severity: 'high',
                description: 'Explicit state transitions',
                impact: 'Clear mental model of all possible states',
                tradeoffs: [
                  'Learning curve for team',
                  'More upfront modeling work',
                  'Verbose configuration'
                ]
              },
              {
                type: 'developer-experience',
                severity: 'high',
                description: 'Excellent debugging',
                impact: 'Can visualize state machine, time-travel debug',
                tradeoffs: [
                  'Additional tooling to learn',
                  'Overkill for simple flows',
                  'Bundle size increase (~30KB)'
                ]
              }
            ],
            signals: [
              {
                type: 'positive',
                strength: 'strong',
                description: 'Recognizes benefits of finite state machines',
                category: 'Architecture Thinking'
              },
              {
                type: 'positive',
                strength: 'strong',
                description: 'Values explicit state modeling',
                category: 'Software Engineering'
              }
            ]
          },
          {
            id: 'opt-3',
            text: 'Use Redux Toolkit with RTK Query',
            consequences: [
              {
                type: 'developer-experience',
                severity: 'high',
                description: 'Comprehensive solution',
                impact: 'Handles state, caching, API calls, optimistic updates',
                tradeoffs: [
                  'Heavier bundle (~50KB)',
                  'Lots of boilerplate even with toolkit',
                  'Might be overkill for form state'
                ]
              },
              {
                type: 'maintainability',
                severity: 'medium',
                description: 'Well-documented patterns',
                impact: 'Large community, lots of examples',
                tradeoffs: [
                  'Learning curve for Redux concepts',
                  'More files and structure',
                  'Team needs Redux knowledge'
                ]
              }
            ],
            signals: [
              {
                type: 'positive',
                strength: 'moderate',
                description: 'Familiar with modern Redux',
                category: 'Technical Knowledge'
              },
              {
                type: 'neutral',
                strength: 'moderate',
                description: 'Solid but potentially over-engineered',
                category: 'Solution Design'
              }
            ]
          },
          {
            id: 'opt-4',
            text: 'Keep state in component with useState, prop drill as needed',
            consequences: [
              {
                type: 'maintainability',
                severity: 'low',
                description: 'Poor scalability',
                impact: 'Will become unwieldy as complexity grows',
                tradeoffs: [
                  'Simple to start',
                  'Hard to test',
                  'Difficult to debug state issues'
                ]
              },
              {
                type: 'developer-experience',
                severity: 'low',
                description: 'Debugging challenges',
                impact: 'State scattered across components',
                tradeoffs: [
                  'No single source of truth',
                  'Prop drilling through many levels',
                  'Hard to implement features like auto-save'
                ]
              }
            ],
            signals: [
              {
                type: 'negative',
                strength: 'strong',
                description: 'Underestimates complexity',
                category: 'Architecture Thinking'
              },
              {
                type: 'negative',
                strength: 'moderate',
                description: 'Limited state management experience',
                category: 'Technical Knowledge'
              }
            ]
          }
        ]
      }
    ]
  }
];
