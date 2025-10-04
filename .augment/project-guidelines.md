# Project Guidelines for AI Development

This document provides comprehensive guidelines for AI assistants working on this Next.js Railway Template.

## Project Philosophy

### Core Values

1. **Simplicity**: Keep solutions simple and maintainable
2. **Type Safety**: Leverage TypeScript to prevent runtime errors
3. **Testability**: Write code that's easy to test
4. **Clarity**: Code should communicate intent clearly
5. **Performance**: Optimize for production deployment

### Design Principles

- **SOLID**: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion
- **KISS**: Keep It Simple, Stupid
- **YAGNI**: You Aren't Gonna Need It
- **DRY**: Don't Repeat Yourself
- **Screaming Architecture**: Structure communicates business intent

## Architecture Patterns

### Feature-Based Organization

Each feature is a self-contained module:

```
features/
└── feature-name/
    ├── feature-name.service.ts    # Business logic
    ├── types.ts                   # Feature-specific types
    ├── components/                # UI components
    │   ├── Component1.tsx
    │   └── Component2.tsx
    └── __tests__/                 # Tests
        ├── feature-name.service.test.ts
        └── components/
```

### Service Pattern

Services encapsulate business logic:

```typescript
export class FeatureService {
  /**
   * Public method with clear documentation
   */
  static async performAction(input: InputType): Promise<OutputType> {
    // Validate input
    const validated = validateInput(input);
    
    // Perform business logic
    const result = await processData(validated);
    
    // Return typed result
    return result;
  }

  /**
   * Private helper methods
   */
  private static async processData(data: ValidatedInput): Promise<ProcessedData> {
    // Implementation
  }
}
```

### Configuration Pattern

Type-safe configuration with validation:

```typescript
import { z } from 'zod';

const configSchema = z.object({
  feature: z.object({
    enabled: z.boolean().default(true),
    apiKey: z.string().optional(),
  }),
});

export type FeatureConfig = z.infer<typeof configSchema>;

export function loadFeatureConfig(): FeatureConfig {
  const config = {
    feature: {
      enabled: process.env.FEATURE_ENABLED === 'true',
      apiKey: process.env.FEATURE_API_KEY,
    },
  };

  return configSchema.parse(config);
}
```

### Adapter Pattern

Infrastructure adapters hide implementation details:

```typescript
// Interface in core
export interface CacheAdapter {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, ttl?: number): Promise<void>;
  delete(key: string): Promise<void>;
}

// Implementation in infrastructure
export class RedisCacheAdapter implements CacheAdapter {
  private client: RedisClient;

  constructor(url: string) {
    this.client = createClient({ url });
  }

  async get(key: string): Promise<string | null> {
    return await this.client.get(key);
  }

  // ... other methods
}
```

## TypeScript Best Practices

### Type Definitions

```typescript
// Good: Explicit and descriptive
interface UserProfile {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

function getUserProfile(userId: string): Promise<UserProfile> {
  // Implementation
}

// Avoid: Implicit or vague
function getUser(id: any): Promise<any> {
  // Implementation
}
```

### Type Guards

```typescript
function isError(value: unknown): value is Error {
  return value instanceof Error;
}

function handleResult(result: unknown) {
  if (isError(result)) {
    console.error(result.message);
  }
}
```

### Discriminated Unions

```typescript
type ApiResult<T> =
  | { success: true; data: T }
  | { success: false; error: ApiError };

function handleResult<T>(result: ApiResult<T>) {
  if (result.success) {
    // TypeScript knows result.data exists
    return result.data;
  } else {
    // TypeScript knows result.error exists
    throw result.error;
  }
}
```

## Error Handling

### Structured Errors

```typescript
export class ApplicationError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500,
    public details?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'ApplicationError';
  }
}

export class ValidationError extends ApplicationError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(message, 'VALIDATION_ERROR', 400, details);
    this.name = 'ValidationError';
  }
}
```

### Error Handling in API Routes

```typescript
export async function GET(request: Request) {
  try {
    const result = await FeatureService.performAction();
    
    return NextResponse.json({
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Feature action failed:', error);
    
    if (error instanceof ValidationError) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: error.code,
            message: error.message,
            details: error.details,
          },
          timestamp: new Date().toISOString(),
        },
        { status: error.statusCode }
      );
    }
    
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: 'An unexpected error occurred',
        },
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
```

## Testing Patterns

### Unit Tests

```typescript
import { FeatureService } from '../feature.service';

describe('FeatureService', () => {
  describe('performAction', () => {
    it('should return expected result for valid input', async () => {
      // Arrange
      const input = { value: 'test' };
      const expected = { processed: true };

      // Act
      const result = await FeatureService.performAction(input);

      // Assert
      expect(result).toEqual(expected);
    });

    it('should throw ValidationError for invalid input', async () => {
      // Arrange
      const invalidInput = { value: '' };

      // Act & Assert
      await expect(
        FeatureService.performAction(invalidInput)
      ).rejects.toThrow(ValidationError);
    });
  });
});
```

### Integration Tests

```typescript
describe('Feature API', () => {
  it('should return 200 and data for valid request', async () => {
    const response = await fetch('/api/feature', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value: 'test' }),
    });

    expect(response.status).toBe(200);
    
    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.data).toBeDefined();
  });
});
```

## Component Patterns

### Functional Components

```typescript
import React from 'react';

interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export function Button({
  label,
  onClick,
  variant = 'primary',
  disabled = false,
}: ButtonProps) {
  const baseClasses = 'px-4 py-2 rounded font-semibold transition-colors';
  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'border-2 border-gray-300 hover:border-gray-400',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
    >
      {label}
    </button>
  );
}
```

### Custom Hooks

```typescript
import { useState, useEffect } from 'react';

interface UseApiOptions<T> {
  url: string;
  initialData?: T;
}

export function useApi<T>({ url, initialData }: UseApiOptions<T>) {
  const [data, setData] = useState<T | undefined>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        
        if (!cancelled) {
          setData(result.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error('Unknown error'));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [url]);

  return { data, loading, error };
}
```

## Performance Optimization

### Caching Strategies

```typescript
// API Route with caching
export const revalidate = 3600; // Revalidate every hour

export async function GET() {
  const data = await fetchExpensiveData();
  return NextResponse.json(data);
}
```

### Database Query Optimization

```typescript
// Use connection pooling
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Implement query caching
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL = 60000; // 1 minute

async function getCachedQuery(key: string, query: () => Promise<any>) {
  const cached = cache.get(key);
  
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }
  
  const data = await query();
  cache.set(key, { data, timestamp: Date.now() });
  
  return data;
}
```

## Security Guidelines

### Input Validation

```typescript
import { z } from 'zod';

const userInputSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(100),
  age: z.number().int().min(0).max(150),
});

export function validateUserInput(input: unknown) {
  return userInputSchema.parse(input);
}
```

### SQL Injection Prevention

```typescript
// Good: Parameterized queries
async function getUser(userId: string) {
  const result = await pool.query(
    'SELECT * FROM users WHERE id = $1',
    [userId]
  );
  return result.rows[0];
}

// Bad: String concatenation
async function getUserBad(userId: string) {
  const result = await pool.query(
    `SELECT * FROM users WHERE id = '${userId}'`
  );
  return result.rows[0];
}
```

### Environment Variable Security

```typescript
// Never expose secrets to client
// Good: Server-side only
const apiKey = process.env.API_KEY;

// Bad: Exposed to client
const publicApiKey = process.env.NEXT_PUBLIC_API_KEY; // Only for truly public values
```

## Logging and Monitoring

### Structured Logging

```typescript
interface LogEntry {
  level: 'info' | 'warn' | 'error';
  message: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

export function log(
  level: LogEntry['level'],
  message: string,
  metadata?: Record<string, unknown>
) {
  const entry: LogEntry = {
    level,
    message,
    timestamp: new Date().toISOString(),
    metadata: {
      environment: process.env.RAILWAY_ENVIRONMENT,
      service: process.env.RAILWAY_SERVICE_ID,
      ...metadata,
    },
  };

  console.log(JSON.stringify(entry));
}
```

## Migration Strategies

### Adding Database Support

1. Add database service to Railway
2. Create database adapter in `src/infrastructure/database/`
3. Define repository interfaces in `src/core/`
4. Implement repositories
5. Use in feature services
6. Add migrations
7. Update health checks

### Adding Authentication

1. Choose auth provider (e.g., Clerk, Auth0, NextAuth)
2. Create auth adapter in `src/infrastructure/auth/`
3. Define auth types in `src/core/types/`
4. Implement middleware
5. Protect API routes
6. Add auth UI components
7. Update documentation

## Continuous Improvement

### Code Review Checklist

- [ ] Follows Screaming Architecture
- [ ] Type-safe with no `any` types
- [ ] Includes tests
- [ ] Documentation updated
- [ ] No hardcoded secrets
- [ ] Error handling implemented
- [ ] Performance considered
- [ ] Security best practices followed

### Refactoring Guidelines

1. Write tests first (if not present)
2. Make small, incremental changes
3. Run tests after each change
4. Update documentation
5. Review and optimize

## Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Next.js Documentation](https://nextjs.org/docs)
- [Railway Documentation](https://docs.railway.app)
- [Clean Code Principles](https://www.amazon.com/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882)
- [Screaming Architecture](https://blog.cleancoder.com/uncle-bob/2011/09/30/Screaming-Architecture.html)

