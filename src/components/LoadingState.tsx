import { Scan } from 'lucide-react';

export function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-12 lg:py-16 space-y-6">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
        <div className="relative p-6 lg:p-8 rounded-full gradient-primary animate-pulse-soft">
          <Scan className="h-10 w-10 lg:h-12 lg:w-12 text-primary-foreground animate-scan" />
        </div>
      </div>
      
      <div className="text-center space-y-2">
        <h3 className="text-xl lg:text-2xl font-semibold text-foreground">
          Analyzing Ingredients
        </h3>
        <p className="text-muted-foreground text-sm lg:text-base">
          Scanning for sugar and hidden sweeteners...
        </p>
      </div>

      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2.5 h-2.5 rounded-full bg-primary animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
