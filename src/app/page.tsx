import { Hero } from '@/features/home/components/Hero';
import { Features } from '@/features/home/components/Features';
import { Demo } from '@/features/home/components/Demo';
import { QuickStart } from '@/features/home/components/QuickStart';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <Demo />
      <QuickStart />
    </main>
  );
}
