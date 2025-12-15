import { Sparkles } from "lucide-react";

export function Header() {
  return (
    <header className="py-4 px-4 md:px-6 border-b bg-background/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto flex items-center gap-3">
        <Sparkles className="h-7 w-7 text-primary" />
        <h1 className="text-3xl font-headline font-bold text-foreground tracking-wider">
          Glamify
        </h1>
      </div>
    </header>
  );
}
