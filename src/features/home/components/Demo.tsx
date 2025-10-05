import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const authPages = [
  {
    title: 'Login',
    description: 'Email and password authentication with validation',
    href: '/login',
  },
  {
    title: 'Sign Up',
    description: 'User registration with password confirmation',
    href: '/signup',
  },
  {
    title: 'Forgot Password',
    description: 'Password reset request flow',
    href: '/forgot-password',
  },
  {
    title: 'Reset Password',
    description: 'New password entry with confirmation',
    href: '/reset-password',
  },
  {
    title: 'Verify Email',
    description: '6-digit verification code input',
    href: '/verify-email',
  },
];

const demoPages = [
  {
    title: 'Dashboard',
    description: 'Sidebar layout with stats and activity feed',
    href: '/dashboard',
  },
];

export function Demo() {
  return (
    <div className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">Live Demo</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Explore the pre-built authentication flows and dashboard components powered by shadcn/ui.
        </p>

        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Authentication Pages</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {authPages.map((page) => (
                <Card key={page.href}>
                  <CardHeader>
                    <CardTitle className="text-lg">{page.title}</CardTitle>
                    <CardDescription className="text-sm">{page.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="outline" className="w-full">
                      <Link href={page.href}>View Demo</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-4">Dashboard</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {demoPages.map((page) => (
                <Card key={page.href}>
                  <CardHeader>
                    <CardTitle className="text-lg">{page.title}</CardTitle>
                    <CardDescription className="text-sm">{page.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="outline" className="w-full">
                      <Link href={page.href}>View Demo</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 bg-muted rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Demo Credentials</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Use these credentials to test the login functionality:
          </p>
          <div className="bg-background p-4 rounded border font-mono text-sm space-y-1">
            <div>
              <span className="text-muted-foreground">Email:</span> demo@example.com
            </div>
            <div>
              <span className="text-muted-foreground">Password:</span> password123
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            All forms include Zod validation, error handling, and loading states. API routes are
            mocked and ready for database integration.
          </p>
        </div>
      </div>
    </div>
  );
}

