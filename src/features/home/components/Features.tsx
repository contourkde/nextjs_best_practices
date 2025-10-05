import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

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
    category: 'UI Components',
    title: 'shadcn/ui Integration',
    description:
      'High-quality, accessible components built with Radix UI and Tailwind CSS. Customizable, copy-paste friendly, and production-ready.',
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
];

export function Features() {
  return (
    <div className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">What You Get</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A foundation to build on, not features to remove. Proven patterns from production apps,
          not experimental ideas.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="hover:border-primary transition-colors">
              <CardHeader>
                <Badge variant="secondary" className="w-fit mb-2">
                  {feature.category}
                </Badge>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
