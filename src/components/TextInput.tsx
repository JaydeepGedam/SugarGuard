import { useState } from 'react';
import { Search, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface TextInputProps {
  onSubmit: (text: string) => void;
  disabled?: boolean;
}

export function TextInput({ onSubmit, disabled }: TextInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (text.trim()) {
      onSubmit(text.trim());
    }
  };

  return (
    <div className="space-y-3">
      <div className="relative">
        <FileText className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
        <Textarea
          placeholder="Paste ingredients list here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={disabled}
          className="min-h-[100px] lg:min-h-[120px] pl-12 pt-4 bg-card border-border/50 
                     focus:border-primary resize-none rounded-xl shadow-soft
                     placeholder:text-muted-foreground/60"
        />
      </div>
      <Button
        onClick={handleSubmit}
        disabled={disabled || !text.trim()}
        className="w-full h-11 lg:h-12 bg-secondary hover:bg-secondary/80 
                   text-secondary-foreground rounded-xl font-semibold
                   transition-all duration-200 disabled:opacity-50"
      >
        <Search className="h-5 w-5 mr-2" />
        Analyze Text
      </Button>
    </div>
  );
}
