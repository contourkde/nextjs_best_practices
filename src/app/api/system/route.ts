import { NextResponse } from 'next/server';
import { HealthService } from '@/features/health/health.service';

/**
 * System Information Endpoint
 * GET /api/system
 * 
 * Provides detailed system information for debugging and monitoring
 */
export async function GET() {
  try {
    const systemInfo = await HealthService.getSystemInfo();
    
    return NextResponse.json({
      success: true,
      data: systemInfo,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Failed to get system info:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'SYSTEM_INFO_ERROR',
          message: 'Failed to retrieve system information',
        },
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}

