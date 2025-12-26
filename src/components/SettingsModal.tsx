import { useState, useEffect } from 'react';
import { Settings, Key, X, Check, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getApiKey, setApiKey, removeApiKey } from '@/lib/openai';
import { useToast } from '@/hooks/use-toast';

interface SettingsModalProps {
  onApiKeyChange?: () => void;
}

export function SettingsModal({ onApiKeyChange }: SettingsModalProps) {
  const [open, setOpen] = useState(false);
  const [key, setKey] = useState('');
  const [hasKey, setHasKey] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const existingKey = getApiKey();
    setHasKey(!!existingKey);
    if (existingKey) {
      setKey('••••••••••••••••' + existingKey.slice(-4));
    }
  }, [open]);

  const handleSave = () => {
    if (!key || key.startsWith('••')) {
      toast({
        title: 'Enter a valid API key',
        variant: 'destructive',
      });
      return;
    }
    
    setApiKey(key);
    setHasKey(true);
    onApiKeyChange?.();
    toast({
      title: 'API Key saved',
      description: 'Your key is stored locally in your browser.',
    });
    setOpen(false);
  };

  const handleRemove = () => {
    removeApiKey();
    setKey('');
    setHasKey(false);
    onApiKeyChange?.();
    toast({
      title: 'API Key removed',
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Settings className="h-5 w-5" />
          {hasKey && (
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-success" />
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="gradient-card border-border/50">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Key className="h-5 w-5 text-primary" />
            API Settings
          </DialogTitle>
          <DialogDescription>
            Enter your OpenAI API key to enable sugar detection. Your key is stored
            locally in your browser and never sent to our servers.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 pt-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              OpenAI API Key
            </label>
            <Input
              type={hasKey && key.startsWith('••') ? 'text' : 'password'}
              placeholder="sk-..."
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="bg-muted/50 border-border/50 focus:border-primary"
            />
            <p className="text-xs text-muted-foreground">
              Get your API key from{' '}
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                platform.openai.com
              </a>
            </p>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSave} className="flex-1 gradient-scan">
              <Check className="h-4 w-4 mr-2" />
              Save Key
            </Button>
            {hasKey && (
              <Button variant="destructive" onClick={handleRemove}>
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
