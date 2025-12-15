import { Header } from '@/components/header';
import { RecommendationEngine } from '@/components/recommendation-engine';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <RecommendationEngine />
      </main>
      <footer className="text-center p-4 text-muted-foreground text-sm font-body">
        <p>Powered by Glamify AI</p>
      </footer>
    </div>
  );
}
