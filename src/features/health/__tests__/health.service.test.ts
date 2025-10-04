import { HealthService } from '../health.service';

describe('HealthService', () => {
  describe('check', () => {
    it('should return healthy status', async () => {
      const result = await HealthService.check();

      expect(result.status).toBe('healthy');
      expect(result.version).toBeDefined();
      expect(result.environment).toBeDefined();
      expect(result.uptime).toBeGreaterThanOrEqual(0);
      expect(result.timestamp).toBeDefined();
      expect(result.checks).toBeDefined();
    });

    it('should include application check', async () => {
      const result = await HealthService.check();

      expect(result.checks).toHaveProperty('application');
      expect(result.checks?.application).toBe(true);
    });

    it('should return valid ISO timestamp', async () => {
      const result = await HealthService.check();

      const timestamp = new Date(result.timestamp);
      expect(timestamp.toISOString()).toBe(result.timestamp);
    });
  });

  describe('getSystemInfo', () => {
    it('should return system information', async () => {
      const result = await HealthService.getSystemInfo();

      expect(result.app).toBeDefined();
      expect(result.app.name).toBeDefined();
      expect(result.app.version).toBeDefined();
      expect(result.app.environment).toBeDefined();
      expect(result.runtime).toBeDefined();
      expect(result.runtime.node).toBeDefined();
      expect(result.runtime.platform).toBeDefined();
      expect(result.runtime.arch).toBeDefined();
      expect(result.uptime).toBeGreaterThanOrEqual(0);
    });

    it('should include Railway metadata when available', async () => {
      // Set Railway environment variables
      process.env.RAILWAY_ENVIRONMENT = 'test';
      process.env.RAILWAY_PROJECT_ID = 'test-project';
      process.env.RAILWAY_SERVICE_ID = 'test-service';

      const result = await HealthService.getSystemInfo();

      expect(result.railway).toBeDefined();
      expect(result.railway?.platform).toBe('railway');
      expect(result.railway?.environment).toBe('test');

      // Clean up
      delete process.env.RAILWAY_ENVIRONMENT;
      delete process.env.RAILWAY_PROJECT_ID;
      delete process.env.RAILWAY_SERVICE_ID;
    });
  });
});

