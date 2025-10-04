import { NextResponse } from 'next/server';
import { HealthService } from '@/features/health/health.service';

/**
 * Health Check Endpoint
 * GET /api/health
 * 
 * Used by Railway for health checks and monitoring
 */
export async function GET() {
  try {
    const healthCheck = await HealthService.check();
    
    const statusCode = healthCheck.status === 'healthy' ? 200 : 503;
    
    return NextResponse.json(healthCheck, { status: statusCode });
  } catch (error) {
    console.error('Health check failed:', error);
    
    return NextResponse.json(
      {
        status: 'unhealthy',
        error: 'Health check failed',
        timestamp: new Date().toISOString(),
      },
      { status: 503 }
    );
  }
}

