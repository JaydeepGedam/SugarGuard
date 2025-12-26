import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { BottomNav } from './BottomNav';

interface MainLayoutProps {
  children: ReactNode;
  onApiKeyChange?: () => void;
}

export function MainLayout({ children, onApiKeyChange }: MainLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header onApiKeyChange={onApiKeyChange} />
      
      <main className="flex-1 pb-20 lg:pb-6">
        <div className="container max-w-6xl mx-auto px-4 py-6">
          {children}
        </div>
      </main>
      
      <div className="hidden lg:block">
        <Footer />
      </div>
      
      {/* Mobile bottom navigation */}
      <BottomNav />
    </div>
  );
}
