import { loadAppConfig, getAppConfig } from '../app.config';

describe('AppConfig', () => {
  describe('loadAppConfig', () => {
    it('should load configuration with default values', () => {
      const config = loadAppConfig();

      expect(config.app.name).toBeDefined();
      expect(config.app.version).toBeDefined();
      expect(config.app.env).toBeDefined();
      expect(config.server.port).toBeGreaterThan(0);
    });

    it('should use environment variables when provided', () => {
      process.env.NEXT_PUBLIC_APP_NAME = 'Test App';
      process.env.NEXT_PUBLIC_APP_VERSION = '2.0.0';
      process.env.PORT = '4000';

      const config = loadAppConfig();

      expect(config.app.name).toBe('Test App');
      expect(config.app.version).toBe('2.0.0');
      expect(config.server.port).toBe(4000);

      // Clean up
      delete process.env.NEXT_PUBLIC_APP_NAME;
      delete process.env.NEXT_PUBLIC_APP_VERSION;
      delete process.env.PORT;
    });

    it('should include Railway configuration when available', () => {
      process.env.RAILWAY_ENVIRONMENT = 'production';
      process.env.RAILWAY_PROJECT_ID = 'proj-123';
      process.env.RAILWAY_SERVICE_ID = 'svc-456';

      const config = loadAppConfig();

      expect(config.railway.environment).toBe('production');
      expect(config.railway.projectId).toBe('proj-123');
      expect(config.railway.serviceId).toBe('svc-456');

      // Clean up
      delete process.env.RAILWAY_ENVIRONMENT;
      delete process.env.RAILWAY_PROJECT_ID;
      delete process.env.RAILWAY_SERVICE_ID;
    });
  });

  describe('getAppConfig', () => {
    it('should return cached configuration', () => {
      const config1 = getAppConfig();
      const config2 = getAppConfig();

      expect(config1).toBe(config2); // Same reference
    });
  });
});

