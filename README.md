# Next.js Railway Template

Production-ready Next.js starter with clean architecture, full TypeScript support, and zero-config Railway deployment.

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/gJOG0o?referralCode=fvqeo8&utm_medium=integration&utm_source=template&utm_campaign=generic)

---

## Why This Template?

**Most Next.js templates give you a framework. This one gives you a foundation.**

While other templates focus on adding every possible feature, this template focuses on what actually matters for production applications:

- **Clean Architecture** - Code organized by what it does, not by framework conventions
- **Railway-Native** - Deploys perfectly on Railway without configuration headaches
- **Type-Safe Everything** - Runtime validation that matches your TypeScript types
- **Battle-Tested Patterns** - Proven architecture that scales from MVP to production
- **Zero Bloat** - Only what you need, nothing you don't

## What You Get

### Architecture That Makes Sense

```
src/
├── features/          # Your business logic, organized by capability
├── core/             # Shared rules and types
├── infrastructure/   # External services (databases, APIs)
└── app/              # Next.js routing layer
```

Your project structure tells you what the app does at a glance. No more hunting through `components/` or `utils/` folders.

### Railway Deployment That Just Works

- Health checks configured correctly
- Environment variables validated at startup
- Graceful shutdown handling
- Production logging built-in
- No mysterious deployment failures

### Type Safety You Can Trust

```typescript
// Configuration validated at runtime
const config = loadAppConfig(); // Throws if invalid

// API responses are type-safe
const health: HealthCheckResponse = await HealthService.check();
```

Zod schemas ensure your runtime data matches your TypeScript types. No more `any` types or runtime surprises.

### Developer Experience That Doesn't Get In Your Way

- **ESLint + Prettier** - Configured, not overwhelming
- **Jest + Testing Library** - Examples included, not mandated
- **Git Hooks** - Catch issues before they hit CI
- **VS Code Settings** - Optimized, not opinionated

## Quick Start

### Deploy Now (2 minutes)

1. Click the Railway button above
2. Set your app name (optional)
3. Deploy

That's it. Your app is live with health checks, monitoring, and automatic deployments.

### Develop Locally (5 minutes)

```bash
# Clone and install
git clone <your-repo>
cd <your-repo>
npm install

# Start developing
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) - you're ready to build.

## What Makes This Different

### vs. create-next-app

**create-next-app** gives you a blank canvas.

**This template** gives you:

- Production-ready architecture
- Railway deployment configuration
- Health check endpoints
- Environment validation
- Testing setup
- CI/CD pipeline

### vs. Feature-Heavy Templates

**Most templates** include authentication, databases, payment processing, and everything else.

**This template** gives you:

- Clean foundation to build on
- Patterns to follow, not features to remove
- Architecture that scales with your needs
- Freedom to choose your own tools

### vs. DIY Setup

**Building from scratch** takes days of configuration.

**This template** gives you:

- Hours of setup compressed into one click
- Proven patterns from production apps
- Documentation that explains the why, not just the what
- Confidence that it works on Railway

## Core Features

### Health Monitoring

```bash
GET /api/health
```

Returns application health status. Railway uses this to ensure your app is running correctly.

### System Information

```bash
GET /api/system
```

Detailed runtime information for debugging and monitoring.

### Environment Validation

Startup fails fast if configuration is invalid. No more discovering missing environment variables in production.

### Graceful Shutdown

Handles SIGTERM correctly for zero-downtime deployments on Railway.

## Built With

- **Next.js 14** - React framework with App Router
- **TypeScript 5.5** - Type safety throughout
- **Tailwind CSS 3.4** - Utility-first styling
- **shadcn/ui** - High-quality, accessible component library
- **Zod** - Runtime type validation
- **React Hook Form** - Performant form validation
- **Jest** - Testing framework

## Documentation

- **[Setup Guide](docs/SETUP.md)** - Detailed setup instructions
- **[Architecture](docs/ARCHITECTURE.md)** - How and why it's structured this way
- **[Deployment](docs/DEPLOYMENT.md)** - Railway deployment guide
- **[Quick Reference](docs/QUICK_REFERENCE.md)** - Common commands and tasks

## Common Tasks

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Run production build

# Code Quality
npm run lint             # Check code quality
npm run format           # Format code
npm run type-check       # Check TypeScript

# Testing
npm test                 # Run tests
npm run test:watch       # Run tests in watch mode
npm run test:coverage    # Generate coverage report
```

## Adding Your First Feature

1. **Create feature directory:**

```bash
mkdir -p src/features/my-feature/{components,__tests__}
```

2. **Implement your service:**

```typescript
// src/features/my-feature/my-feature.service.ts
export class MyFeatureService {
  static async doSomething() {
    // Your business logic
  }
}
```

3. **Create API route:**

```typescript
// src/app/api/my-feature/route.ts
import { MyFeatureService } from '@/features/my-feature/my-feature.service';

export async function GET() {
  const result = await MyFeatureService.doSomething();
  return Response.json(result);
}
```

4. **Write tests:**

```typescript
// src/features/my-feature/__tests__/my-feature.service.test.ts
describe('MyFeatureService', () => {
  it('should work', () => {
    // Your tests
  });
});
```

## License

MIT - Use it for anything, no attribution required.

## Support

- **Issues**: [GitHub Issues](https://github.com/your-username/your-repo/issues)
- **Railway**: [Railway Discord](https://discord.gg/railway)
- **Next.js**: [Next.js Documentation](https://nextjs.org/docs)
