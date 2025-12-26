import { Shield, ShieldAlert, AlertTriangle, Check, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { AnalysisResult } from '@/lib/openai';

interface ResultDisplayProps {
  result: AnalysisResult;
  onReset: () => void;
}

export function ResultDisplay({ result, onReset }: ResultDisplayProps) {
  const isSafe = !result.containsSugar;

  return (
    <div className="flex flex-col items-center py-8 lg:py-12 space-y-6">
      {/* Status Icon */}
      <div
        className={`relative p-7 lg:p-8 rounded-full animate-shield-pulse ${
          isSafe ? 'gradient-success shadow-success' : 'gradient-danger shadow-danger'
        }`}
      >
        {isSafe ? (
          <Shield className="h-14 w-14 lg:h-16 lg:w-16 text-success-foreground" />
        ) : (
          <ShieldAlert className="h-14 w-14 lg:h-16 lg:w-16 text-destructive-foreground" />
        )}
        
        {/* Badge */}
        <div
          className={`absolute -bottom-2 -right-2 p-2 rounded-full ${
            isSafe ? 'bg-success' : 'bg-destructive'
          }`}
        >
          {isSafe ? (
            <Check className="h-5 w-5 text-success-foreground" />
          ) : (
            <AlertTriangle className="h-5 w-5 text-destructive-foreground" />
          )}
        </div>
      </div>

      {/* Status Text */}
      <div className="text-center space-y-2">
        <h2
          className={`text-2xl lg:text-3xl font-bold ${
            isSafe ? 'text-success' : 'text-destructive'
          }`}
        >
          {isSafe ? 'Sugar Free Approved' : 'Sugar Detected!'}
        </h2>
        <p className="text-muted-foreground max-w-sm text-sm lg:text-base">{result.summary}</p>
      </div>

      {/* Sugar List */}
      {result.sugarIngredients.length > 0 && (
        <div className="w-full max-w-sm space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground text-center">
            Found Ingredients:
          </h3>
          <div className="bg-card rounded-xl p-4 border border-destructive/30 shadow-soft">
            <ul className="space-y-2">
              {result.sugarIngredients.map((ingredient, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-destructive"
                >
                  <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                  <span className="font-medium">{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Reset Button */}
      <Button
        onClick={onReset}
        variant="outline"
        className="mt-4 border-border hover:bg-muted/50 rounded-xl"
      >
        <RefreshCw className="h-4 w-4 mr-2" />
        Scan Another
      </Button>
    </div>
  );
}
