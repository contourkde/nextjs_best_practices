import React from 'react';

export function QuickStart() {
  return (
    <div className="py-16 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">Get Started</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          Deploy in 2 minutes or develop locally in 5. No configuration required.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-semibold mb-3">Deploy Now</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
              Click the Railway button, set your app name, and deploy. Health checks, monitoring,
              and automatic deployments included.
            </p>
            <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded border border-gray-200 dark:border-gray-700">
              <code className="text-xs text-gray-700 dark:text-gray-300">
                railway.app/template/your-id
              </code>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-semibold mb-3">Develop Locally</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
              Clone, install, and start building. All tooling configured and ready.
            </p>
            <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded border border-gray-200 dark:border-gray-700 font-mono text-xs space-y-1">
              <div className="text-gray-700 dark:text-gray-300">git clone &lt;your-repo&gt;</div>
              <div className="text-gray-700 dark:text-gray-300">npm install</div>
              <div className="text-gray-700 dark:text-gray-300">npm run dev</div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-2xl font-semibold mb-3">Add Your First Feature</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
            Create a feature directory, implement your service, add an API route, and write tests.
            Follow the existing patterns in{' '}
            <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-xs">
              src/features/
            </code>
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-2">
                SERVICE
              </div>
              <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded border border-gray-200 dark:border-gray-700 font-mono text-xs">
                <div className="text-gray-700 dark:text-gray-300">src/features/my-feature/</div>
                <div className="text-gray-700 dark:text-gray-300 ml-4">my-feature.service.ts</div>
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-2">
                API ROUTE
              </div>
              <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded border border-gray-200 dark:border-gray-700 font-mono text-xs">
                <div className="text-gray-700 dark:text-gray-300">src/app/api/my-feature/</div>
                <div className="text-gray-700 dark:text-gray-300 ml-4">route.ts</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
