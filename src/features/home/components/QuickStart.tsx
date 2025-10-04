import React from 'react';

export function QuickStart() {
  return (
    <div className="py-16 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Quick Start</h2>

        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-semibold mb-4">1. Deploy to Railway</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Click the &quot;Deploy on Railway&quot; button to create your own instance
            </p>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
              <code className="text-sm">https://railway.app/template/your-template-id</code>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-4">2. Clone and Develop Locally</h3>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 space-y-2">
              <code className="block text-sm">
                git clone https://github.com/yourusername/nextjs-railway-template.git
              </code>
              <code className="block text-sm">cd nextjs-railway-template</code>
              <code className="block text-sm">npm install</code>
              <code className="block text-sm">npm run dev</code>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-4">3. Customize and Build</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Start building your features in the{' '}
              <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">src/features</code>{' '}
              directory following the Screaming Architecture pattern
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
