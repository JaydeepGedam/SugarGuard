import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-6 border-t border-border/50">
      <p className="text-sm text-muted-foreground text-center flex items-center justify-center gap-1.5">
        Made with <Heart className="h-4 w-4 text-destructive fill-destructive" /> Jaydeep Nitin Gedam | All Rights Reserved
      </p>
    </footer>
  );
}
