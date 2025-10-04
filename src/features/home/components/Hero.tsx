import React from 'react';

export function Hero() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Next.js Railway Template
      </h1>
      <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
        Production-ready Next.js template optimized for Railway deployment with Screaming
        Architecture
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <a
          href="https://railway.app/template"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Deploy on Railway
        </a>
        <a
          href="https://github.com/yourusername/nextjs-railway-template"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg font-semibold hover:border-gray-400 dark:hover:border-gray-500 transition-colors"
        >
          View on GitHub
        </a>
      </div>
    </div>
  );
}

