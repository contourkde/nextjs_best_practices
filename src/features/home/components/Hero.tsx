import React from 'react';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
        Next.js Railway Template
      </h1>
      <p className="text-xl md:text-2xl text-foreground mb-4 max-w-3xl">
        Production-ready Next.js starter with clean architecture and zero-config Railway deployment
      </p>
      <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl">
        Unlike bloated templates, this gives you a proven foundation with Screaming Architecture and
        Railway-native deployment—build features, not boilerplate.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Button asChild size="lg">
          <a href="https://railway.app/template" target="_blank" rel="noopener noreferrer">
            Deploy on Railway
          </a>
        </Button>
        <Button asChild variant="outline" size="lg">
          <a
            href="https://github.com/your-username/nextjs-railway-template"
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub
          </a>
        </Button>
      </div>
    </div>
  );
}
