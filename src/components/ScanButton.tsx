import { useRef } from 'react';
import { Camera, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ScanButtonProps {
  onImageSelect: (base64: string) => void;
  disabled?: boolean;
}

export function ScanButton({ onImageSelect, disabled }: ScanButtonProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      onImageSelect(base64);
    };
    reader.readAsDataURL(file);
    
    e.target.value = '';
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
      />
      <Button
        onClick={() => fileInputRef.current?.click()}
        disabled={disabled}
        className="w-full h-28 lg:h-36 gradient-primary text-primary-foreground text-base lg:text-lg font-semibold 
                   rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-primary
                   active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-4">
            <Camera className="h-7 w-7 lg:h-8 lg:w-8" />
            <span className="text-xl lg:text-2xl opacity-50">/</span>
            <Upload className="h-7 w-7 lg:h-8 lg:w-8" />
          </div>
          <span>Scan or Upload Label</span>
        </div>
      </Button>
    </>
  );
}
