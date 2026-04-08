import { Bell, User } from 'lucide-react';
import { User as UserType } from '../types';
import { KenwellLogo } from './shared/KenwellLogo';
import { Button } from './ui/button';

interface HeaderProps {
  user: UserType;
}

export function Header({ user }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <KenwellLogo />

          <div className="flex items-center gap-4">
            <Button variant="ghost" className="relative p-2 hover:bg-secondary rounded-full transition-colors">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>

            <div className="flex items-center gap-3 pl-4 border-l border-border">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-foreground">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
              <img
                src={user.photo}
                alt={user.name}
                className="w-9 h-9 rounded-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
