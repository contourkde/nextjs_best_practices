import { getAppConfig } from '@/core/config/app.config';
import { HealthCheckResponse } from '@/core/types/api.types';
import { getRailwayMetadata } from '@/infrastructure/railway/railway.service';

/**
 * Health Check Service
 * Provides health check functionality for the application
 */

const startTime = Date.now();

export class HealthService {
  /**
   * Perform a health check
   */
  static async check(): Promise<HealthCheckResponse> {
    const config = getAppConfig();
    const uptime = Date.now() - startTime;

    // Perform basic health checks
    const checks = {
      application: true,
      // Add more checks as needed (database, cache, etc.)
    };

    const isHealthy = Object.values(checks).every((check) => check === true);

    return {
      status: isHealthy ? 'healthy' : 'unhealthy',
      version: config.app.version,
      environment: config.app.env,
      uptime,
      timestamp: new Date().toISOString(),
      checks,
    };
  }

  /**
   * Get detailed system information
   */
  static async getSystemInfo() {
    const config = getAppConfig();
    const railwayMetadata = getRailwayMetadata();

    return {
      app: {
        name: config.app.name,
        version: config.app.version,
        environment: config.app.env,
      },
      runtime: {
        node: process.version,
        platform: process.platform,
        arch: process.arch,
      },
      railway: railwayMetadata,
      uptime: Date.now() - startTime,
    };
  }
}

