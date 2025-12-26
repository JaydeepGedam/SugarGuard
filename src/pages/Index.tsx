import { useState, useEffect } from 'react';
import { MainLayout } from '@/components/layout';
import { ScanButton } from '@/components/ScanButton';
import { TextInput } from '@/components/TextInput';
import { LoadingState } from '@/components/LoadingState';
import { ResultDisplay } from '@/components/ResultDisplay';
import { ApiKeyPrompt } from '@/components/ApiKeyPrompt';
import { analyzeIngredients, getApiKey, type AnalysisResult } from '@/lib/openai';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { Shield, Leaf, Heart } from 'lucide-react';

type AppState = 'idle' | 'loading' | 'result';

const Index = () => {
  const [state, setState] = useState<AppState>('idle');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [hasApiKey, setHasApiKey] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setHasApiKey(!!getApiKey());
  }, []);

  const handleApiKeyChange = () => {
    setHasApiKey(!!getApiKey());
  };

  const handleAnalyze = async (input: string | { type: 'image'; base64: string }) => {
    const apiKey = getApiKey();
    if (!apiKey) {
      toast({
        title: 'API Key Required',
        description: 'Please add your OpenAI API key in settings.',
        variant: 'destructive',
      });
      return;
    }

    setState('loading');
    setResult(null);

    try {
      const analysisResult = await analyzeIngredients(apiKey, input);
      setResult(analysisResult);
      setState('result');
    } catch (error) {
      console.error('Analysis error:', error);
      toast({
        title: 'Analysis Failed',
        description: error instanceof Error ? error.message : 'Something went wrong',
        variant: 'destructive',
      });
      setState('idle');
    }
  };

  const handleImageSelect = (base64: string) => {
    handleAnalyze({ type: 'image', base64 });
  };

  const handleTextSubmit = (text: string) => {
    handleAnalyze(text);
  };

  const handleReset = () => {
    setState('idle');
    setResult(null);
  };

  const features = [
    { icon: Shield, title: 'Sugar Detection', desc: 'Scan labels instantly' },
    { icon: Leaf, title: 'Sugar-Free Diet', desc: 'Coming soon' },
    { icon: Heart, title: 'Healthy Recipes', desc: 'Coming soon' },
  ];

  return (
    <MainLayout onApiKeyChange={handleApiKeyChange}>
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left Column - Scanner */}
        <div className="order-2 lg:order-1">
          {state === 'loading' && <LoadingState />}
          
          {state === 'result' && result && (
            <ResultDisplay result={result} onReset={handleReset} />
          )}

          {state === 'idle' && (
            <>
              {!hasApiKey ? (
                <ApiKeyPrompt />
              ) : (
                <div className="space-y-6">
                  <ScanButton
                    onImageSelect={handleImageSelect}
                    disabled={state !== 'idle'}
                  />

                  <div className="flex items-center gap-4">
                    <Separator className="flex-1 bg-border/50" />
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      or paste text
                    </span>
                    <Separator className="flex-1 bg-border/50" />
                  </div>

                  <TextInput
                    onSubmit={handleTextSubmit}
                    disabled={state !== 'idle'}
                  />
                </div>
              )}
            </>
          )}
        </div>

        {/* Right Column - Hero & Features */}
        <div className="order-1 lg:order-2 space-y-8">
          <div className="text-center lg:text-left space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Your Sugar-Free
              <span className="text-primary block">Companion</span>
            </h1>
            <p className="text-muted-foreground text-base lg:text-lg max-w-md mx-auto lg:mx-0">
              Scan food labels, detect hidden sugars, and stay on track with your sugar-free lifestyle.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {features.map((feature, i) => (
              <div
                key={i}
                className={`flex items-center gap-4 p-4 rounded-2xl bg-card shadow-soft border border-border/50 transition-all hover:shadow-primary/10 ${
                  i === 0 ? 'ring-2 ring-primary/20' : 'opacity-60'
                }`}
              >
                <div className={`p-3 rounded-xl ${i === 0 ? 'gradient-primary' : 'bg-muted'}`}>
                  <feature.icon className={`h-5 w-5 ${i === 0 ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Index;
