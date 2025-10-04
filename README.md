# Next.js Railway Template

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/your-template-id)

A production-ready Next.js template optimized for Railway deployment, featuring Screaming Architecture, TypeScript, and modern best practices.

## ✨ Features

- 🚂 **Railway Optimized** - Pre-configured for seamless Railway deployment
- 🏗️ **Screaming Architecture** - Feature-based structure that communicates business intent
- 📘 **TypeScript First** - Full type safety with strict configuration
- ✅ **Production Ready** - Security headers, error handling, and monitoring
- ⚡ **Developer Experience** - ESLint, Prettier, Husky pre-configured
- 🎨 **Modern Stack** - Next.js 14, React 18, Tailwind CSS

## 🚀 Quick Start

### Deploy to Railway

Click the "Deploy on Railway" button above to create your own instance in seconds.

### Local Development

```bash
# Clone the repository
git clone https://github.com/your-username/nextjs-railway-template.git
cd nextjs-railway-template

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your configuration
# NEXT_PUBLIC_APP_NAME=Your App Name
# NEXT_PUBLIC_APP_VERSION=1.0.0

# Start development server
npm run dev
```

> **Note**: The first `npm install` will generate `package-lock.json` which is required for Railway deployment.

Open [http://localhost:3000](http://localhost:3000) to see your application.

### GitHub Repository Setup

If you're setting up this template for the first time:

1. **Create a GitHub repository** (see [GITHUB_SETUP.md](./GITHUB_SETUP.md) for detailed instructions)
2. **Push the code** to your repository
3. **Connect Railway** to your GitHub repository for automatic deployments
4. **Configure environment variables** in Railway dashboard

For complete setup instructions, see [GITHUB_SETUP.md](./GITHUB_SETUP.md).

## 📁 Project Structure

```
nextjs-railway-template/
├── src/
│   ├── features/           # Business features (Screaming Architecture)
│   │   ├── health/        # Health check feature
│   │   └── home/          # Home page feature
│   ├── core/              # Core business logic
│   │   ├── config/        # Configuration management
│   │   └── types/         # Shared TypeScript types
│   ├── infrastructure/    # External integrations
│   │   └── railway/       # Railway-specific utilities
│   └── app/               # Next.js app directory
│       ├── api/           # API routes
│       └── ...            # Pages and layouts
├── public/                # Static assets
├── docs/                  # Documentation
└── config files
```

## 🛠️ Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
npm run format       # Format code with Prettier
npm test             # Run tests
```

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
NEXT_PUBLIC_APP_NAME=Your App Name
NEXT_PUBLIC_APP_VERSION=1.0.0
NODE_ENV=production
```

Railway automatically provides these variables:

- `PORT` - Application port
- `RAILWAY_ENVIRONMENT` - Current environment
- `RAILWAY_PROJECT_ID` - Project identifier
- `RAILWAY_SERVICE_ID` - Service identifier

### Railway Configuration

The template includes `railway.json` for Railway-specific configuration:

```json
{
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "healthcheckPath": "/api/health",
    "restartPolicyType": "ON_FAILURE"
  }
}
```

## 📊 Health Checks

The template includes built-in health check endpoints:

- `GET /api/health` - Basic health check (used by Railway)
- `GET /api/system` - Detailed system information

## 🏗️ Architecture

This template follows **Screaming Architecture** principles:

- **Features First**: Code is organized by business features, not technical layers
- **Clear Intent**: Directory structure communicates what the application does
- **Separation of Concerns**: Core logic, infrastructure, and presentation are separated
- **Testability**: Each feature is independently testable

See [ARCHITECTURE.md](./docs/ARCHITECTURE.md) for detailed architecture documentation.

## 🧪 Testing

```bash
npm test              # Run all tests
npm run test:watch    # Run tests in watch mode
npm run test:coverage # Generate coverage report
```

## 🚢 Deployment

### Railway Deployment

1. Click the "Deploy on Railway" button
2. Configure environment variables
3. Deploy automatically on every push to main

### Manual Deployment

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📚 Documentation

- [Architecture Guide](./docs/ARCHITECTURE.md)
- [Contributing Guide](./docs/CONTRIBUTING.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Railway Best Practices](./docs/RAILWAY.md)

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](./docs/CONTRIBUTING.md) for details.

## 📄 License

MIT License - see [LICENSE](./LICENSE) for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Deployed on [Railway](https://railway.app/)
- Inspired by Clean Architecture and Screaming Architecture principles

---

**Need help?** Check out the [documentation](./docs/) or open an issue.
