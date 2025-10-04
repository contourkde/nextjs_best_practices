/**
 * Railway Service
 * Provides utilities for Railway-specific functionality
 */

export interface RailwayEnvironment {
  isRailway: boolean;
  environment?: string;
  projectId?: string;
  serviceId?: string;
}

/**
 * Detect if the application is running on Railway
 */
export function getRailwayEnvironment(): RailwayEnvironment {
  return {
    isRailway: !!process.env.RAILWAY_ENVIRONMENT,
    environment: process.env.RAILWAY_ENVIRONMENT,
    projectId: process.env.RAILWAY_PROJECT_ID,
    serviceId: process.env.RAILWAY_SERVICE_ID,
  };
}

/**
 * Get Railway-specific metadata for logging and monitoring
 */
export function getRailwayMetadata() {
  const env = getRailwayEnvironment();
  
  if (!env.isRailway) {
    return null;
  }

  return {
    platform: 'railway',
    environment: env.environment,
    projectId: env.projectId,
    serviceId: env.serviceId,
  };
}

