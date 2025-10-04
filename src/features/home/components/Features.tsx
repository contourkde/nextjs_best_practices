import React from 'react';

interface Feature {
  title: string;
  description: string;
  category: string;
}

const features: Feature[] = [
  {
    category: 'Architecture',
    title: 'Clean Architecture',
    description:
      'Code organized by business capability, not framework conventions. Your project structure tells you what the app does at a glance.',
  },
  {
    category: 'Deployment',
    title: 'Railway-Native',
    description:
      'Health checks, environment validation, and graceful shutdown configured correctly. No mysterious deployment failures.',
  },
  {
    category: 'Type Safety',
    title: 'Runtime Validation',
    description:
      'Zod schemas ensure runtime data matches TypeScript types. Configuration validated at startup—fail fast, not in production.',
  },
  {
    category: 'Developer Experience',
    title: 'Zero Bloat',
    description:
      'ESLint, Prettier, Jest configured but not overwhelming. Examples included, patterns suggested, nothing mandated.',
  },
  {
    category: 'Production Ready',
    title: 'Battle-Tested Patterns',
    description:
      'Security headers, error handling, logging, and monitoring built-in. Proven architecture that scales from MVP to production.',
  },
  {
    category: 'Modern Stack',
    title: 'Latest Best Practices',
    description:
      'Next.js 14 App Router, TypeScript 5.5, Tailwind CSS 3.4. Modern tooling without the configuration headaches.',
  },
];

export function Features() {
  return (
    <div className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">What You Get</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          A foundation to build on, not features to remove. Proven patterns from production apps,
          not experimental ideas.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
            >
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-2 uppercase tracking-wide">
                {feature.category}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
