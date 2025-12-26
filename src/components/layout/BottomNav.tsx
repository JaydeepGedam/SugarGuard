import { Scan, MessageCircle } from 'lucide-react';
import { NavLink } from '@/components/NavLink';

const navItems = [
  { label: 'Scanner', href: '/', icon: Scan },
  { label: 'Chat', href: '/chat', icon: MessageCircle },
];

export function BottomNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t border-border/50">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className="flex flex-col items-center justify-center gap-1 py-2 px-6 text-muted-foreground hover:text-foreground transition-colors"
            activeClassName="text-primary"
          >
            <item.icon className="h-5 w-5" />
            <span className="text-xs font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
