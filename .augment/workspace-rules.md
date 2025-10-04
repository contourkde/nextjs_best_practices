# Augment Workspace Rules

This file contains AI assistant rules and guidelines for working with this Next.js Railway Template project.

## Project Overview

This is a production-ready Next.js template optimized for Railway deployment, featuring:

- Screaming Architecture (feature-based structure)
- TypeScript with strict configuration
- Railway-optimized deployment
- Modern development practices

## Code Organization Principles

### Screaming Architecture

The project follows Screaming Architecture where the structure communicates business intent:

```
src/
├── features/           # Business features (what the app does)
├── core/              # Core business logic and types
├── infrastructure/    # External integrations
└── app/               # Next.js routing and presentation
```

**When adding new features:**

1. Create a new directory in `src/features/`
2. Implement business logic in service files
3. Add types in `types.ts` if needed
4. Create API routes in `src/app/api/`
5. Add tests in `__tests__/`

### Dependency Flow

Always follow the dependency rule:

- `app/` → `features/` → `core/`
- `features/` → `infrastructure/`
- `core/` never depends on `features/`, `infrastructure/`, or `app/`

## TypeScript Guidelines

### Strict Type Safety

- Use strict TypeScript configuration
- Provide explicit types for function parameters and return values
- Avoid `any` - use `unknown` if type is truly unknown
- Leverage type inference where appropriate

### Type Organization

- Shared types go in `src/core/types/`
- Feature-specific types go in `src/features/[feature]/types.ts`
- API types extend from core types

## Configuration Management

### Environment Variables

- All configuration goes through `src/core/config/app.config.ts`
- Use Zod for validation
- Provide sensible defaults
- Document all variables in `.env.example`

### Railway-Specific

- Railway variables are automatically provided (PORT, RAILWAY_ENVIRONMENT, etc.)
- Use `src/infrastructure/railway/railway.service.ts` for Railway-specific logic
- Never hardcode Railway-specific values

## API Development

### API Routes

- All API routes in `src/app/api/`
- Delegate to feature services
- Handle HTTP concerns only (request/response)
- No business logic in route handlers

### Response Format

Use standard response format from `src/core/types/api.types.ts`:

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  timestamp: string;
}
```

### Error Handling

- Return appropriate HTTP status codes
- Use structured error responses
- Don't leak sensitive information
- Log errors with context

## Testing Strategy

### Test Organization

```
src/features/[feature]/
└── __tests__/
    ├── [feature].service.test.ts
    └── components/
        └── Component.test.tsx
```

### Test Coverage

- Focus on business logic (services)
- Test edge cases and error conditions
- Integration tests for API routes
- Aim for >80% coverage on critical paths

### Test Naming

```typescript
describe('FeatureService', () => {
  describe('methodName', () => {
    it('should do something when condition', () => {
      // Test implementation
    });
  });
});
```

## Component Development

### Component Structure

```typescript
// src/features/[feature]/components/ComponentName.tsx
import React from 'react';

interface ComponentNameProps {
  // Props definition
}

export function ComponentName({ prop1, prop2 }: ComponentNameProps) {
  // Component implementation
}
```

### Styling

- Use Tailwind CSS for styling
- Follow mobile-first approach
- Use semantic class names
- Keep components responsive

## Railway Deployment

### Health Checks

- Health check endpoint: `/api/health`
- Must return 200 for healthy, 503 for unhealthy
- Keep checks lightweight (< 100ms)
- Check critical dependencies

### Configuration

- Use `railway.json` for Railway-specific config
- Use Nixpacks builder (default)
- Configure health check path and timeout
- Set appropriate restart policy

## Git Workflow

### Commit Messages

Follow conventional commits:

```
type(scope): subject

body (optional)
```

Types: feat, fix, docs, style, refactor, test, chore

### Branch Naming

```
feature/feature-name
fix/bug-description
docs/documentation-update
refactor/code-improvement
```

## Code Quality

### Pre-commit Checks

Husky runs these checks before commit:

- ESLint
- Prettier
- Type checking

### CI/CD

GitHub Actions runs:

- Linting
- Type checking
- Tests
- Build verification

## Documentation

### Code Comments

- Use JSDoc for public APIs
- Explain "why", not "what"
- Keep comments up to date
- Document complex logic

### Documentation Files

- Update README.md for user-facing changes
- Update ARCHITECTURE.md for structural changes
- Update CONTRIBUTING.md for process changes
- Update DEPLOYMENT.md for deployment changes

## Performance Considerations

### Next.js Optimization

- Use `output: 'standalone'` for Railway
- Implement proper caching strategies
- Optimize images with Next.js Image component
- Use dynamic imports for code splitting

### Database Queries

- Use connection pooling
- Implement query caching
- Add proper indexes
- Monitor query performance

## Security Best Practices

### Environment Variables

- Never commit secrets
- Use Railway's secret management
- Validate all environment variables
- Provide example values in `.env.example`

### Input Validation

- Validate all external input
- Use Zod schemas for validation
- Sanitize user input
- Implement rate limiting if needed

### Security Headers

- Configured in `next.config.js`
- HSTS, X-Frame-Options, CSP, etc.
- Review and update regularly

## Common Tasks

### Adding a New Feature

1. Create feature directory: `src/features/new-feature/`
2. Create service: `new-feature.service.ts`
3. Add types if needed: `types.ts`
4. Create API route: `src/app/api/new-feature/route.ts`
5. Add tests: `__tests__/new-feature.service.test.ts`
6. Update documentation

### Adding a Database

1. Add database service to Railway
2. Create adapter: `src/infrastructure/database/`
3. Define repository interface in core
4. Implement repository
5. Use in feature services
6. Add connection pooling
7. Update health checks

### Adding External Service

1. Create adapter: `src/infrastructure/service-name/`
2. Define interface in core
3. Implement adapter
4. Configure in `core/config/`
5. Add to health checks if critical
6. Document in README

## AI Assistant Guidelines

When working with this project:

1. **Respect the Architecture**: Always follow Screaming Architecture principles
2. **Type Safety First**: Provide explicit types, avoid `any`
3. **Test Coverage**: Add tests for new features
4. **Documentation**: Update relevant documentation
5. **Railway Optimization**: Consider Railway deployment in all changes
6. **Security**: Never commit secrets, validate inputs
7. **Performance**: Consider performance implications
8. **Code Quality**: Follow ESLint and Prettier rules

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Railway Documentation](https://docs.railway.app)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Screaming Architecture](https://blog.cleancoder.com/uncle-bob/2011/09/30/Screaming-Architecture.html)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
