import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function QuickStart() {
  return (
    <div className="py-16 px-4 bg-muted/50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">Get Started</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Deploy in 2 minutes or develop locally in 5. No configuration required.
        </p>

        {/* <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Deploy Now</CardTitle>
              <CardDescription>
                Click the Railway button, set your app name, and deploy. Health checks, monitoring,
                and automatic deployments included.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-3 rounded border font-mono text-xs">
                railway.app/template/your-id
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Develop Locally</CardTitle>
              <CardDescription>
                Clone, install, and start building. All tooling configured and ready.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-3 rounded border font-mono text-xs space-y-1">
                <div>git clone &lt;your-repo&gt;</div>
                <div>npm install</div>
                <div>npm run dev</div>
              </div>
            </CardContent>
          </Card>
        </div> */}

        <Card>
          <CardHeader>
            <CardTitle>Add Your First Feature</CardTitle>
            <CardDescription>
              Create a feature directory, implement your service, add an API route, and write tests.
              Follow the existing patterns in{' '}
              <code className="bg-muted px-2 py-1 rounded text-xs">src/features/</code>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Badge variant="secondary" className="mb-2">
                  SERVICE
                </Badge>
                <div className="bg-muted p-3 rounded border font-mono text-xs">
                  <div>src/features/my-feature/</div>
                  <div className="ml-4">my-feature.service.tsx</div>
                </div>
              </div>
              <div>
                <Badge variant="secondary" className="mb-2">
                  API ROUTE
                </Badge>
                <div className="bg-muted p-3 rounded border font-mono text-xs">
                  <div>src/app/api/my-feature/</div>
                  <div className="ml-4">route.tsx</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Project Folder Structure</CardTitle>
            <CardDescription>
              Your project is organized by business capability, not framework conventions. Your code
              tells you what the app does at a glance.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted p-3 rounded border font-mono text-xs">
              <div>src/</div>
              <div className="ml-4">app/</div>
              <div className="ml-4">components/</div>
              <div className="ml-4">features/</div>
              <div className="ml-4">core/</div>
              <div className="ml-4">lib/</div>
              <div className="ml-4">hooks/</div>
              <div className="ml-4">types/</div>
              <div className="ml-4">utils/</div>
              <div className="ml-4">styles/</div>
              <div className="ml-4">config/</div>
              <div className="ml-4">...etc</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
