import React from 'react';

interface Feature {
  title: string;
  description: string;
  icon: string;
}

const features: Feature[] = [
  {
    title: 'Railway Optimized',
    description:
      'Pre-configured for seamless deployment on Railway with health checks and monitoring',
    icon: '🚂',
  },
  {
    title: 'Screaming Architecture',
    description: 'Feature-based structure that clearly communicates business intent',
    icon: '🏗️',
  },
  {
    title: 'TypeScript First',
    description: 'Full type safety with strict TypeScript configuration',
    icon: '📘',
  },
  {
    title: 'Production Ready',
    description: 'Security headers, error handling, and best practices built-in',
    icon: '✅',
  },
  {
    title: 'Developer Experience',
    description: 'ESLint, Prettier, Husky, and Git hooks configured out of the box',
    icon: '⚡',
  },
  {
    title: 'Modern Stack',
    description: 'Next.js 14, React 18, Tailwind CSS, and latest best practices',
    icon: '🎨',
  },
];

export function Features() {
  return (
    <div className="py-16 px-4">
      <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-lg transition-shadow"
          >
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
