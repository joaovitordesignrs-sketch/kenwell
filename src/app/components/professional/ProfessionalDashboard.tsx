import { useState } from 'react';
import { Home, Calendar, Users, FileText, DollarSign, Settings, LogOut, User as UserIcon } from 'lucide-react';
import { User } from '../../types';
import { ProfessionalHome } from './ProfessionalHome';
import { AgendaManagement } from './AgendaManagement';
import { ClientManagement } from './ClientManagement';
import { MedicalRecords } from './MedicalRecords';
import { FinancialModule } from './FinancialModule';
import { ProfessionalSettings } from './ProfessionalSettings';
import { ProfessionalOnboarding } from './ProfessionalOnboarding';
import { KenwellLogo } from '../shared/KenwellLogo';
import { Button } from '../ui/button';

interface ProfessionalDashboardProps {
  user: User;
  onLogout: () => void;
  onSwitchRole: (role: 'patient' | 'professional') => void;
}

type TabId = 'home' | 'agenda' | 'clients' | 'records' | 'financial' | 'settings';

export function ProfessionalDashboard({ user, onLogout, onSwitchRole }: ProfessionalDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [showOnboarding, setShowOnboarding] = useState(true);

  const menuItems = [
    { id: 'home' as TabId, label: 'Home', icon: Home },
    { id: 'agenda' as TabId, label: 'Agenda', icon: Calendar },
    { id: 'clients' as TabId, label: 'Clientes', icon: Users },
    { id: 'records' as TabId, label: 'Prontuário', icon: FileText },
    { id: 'financial' as TabId, label: 'Financeiro', icon: DollarSign },
    { id: 'settings' as TabId, label: 'Settings', icon: Settings },
  ];

  // If onboarding is active, show only onboarding
  if (showOnboarding) {
    return (
      <ProfessionalOnboarding
        userName={user.name}
        onComplete={() => setShowOnboarding(false)}
        onSkip={() => setShowOnboarding(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-[88px] bg-card/80 backdrop-blur-xl border-r border-border/50 flex flex-col items-center py-6 fixed h-screen left-0 top-0 shadow-sm z-50">
        {/* Logo */}
        <div className="mb-10 group cursor-pointer">
          <KenwellLogo size="md" showText={false} />
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-2 w-full px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => setActiveTab(item.id)}
                className={`relative w-full h-14 flex flex-col items-center justify-center rounded-xl text-xs font-medium transition-all duration-200 group ${
                  activeTab === item.id
                    ? 'bg-primary text-white shadow-lg shadow-[#10B981]/25'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
                title={item.label}
              >
                {activeTab === item.id && (
                  <div className="absolute inset-0 bg-white/10 rounded-xl" />
                )}
                <Icon className={`w-5 h-5 mb-1 relative z-10 ${activeTab === item.id ? '' : 'group-hover:scale-110 transition-transform'}`} />
                <span className="relative z-10 leading-none">{item.label}</span>
              </Button>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="w-full px-3 space-y-2">
          {/* Switch to Patient */}
          <Button
            variant="ghost"
            onClick={() => onSwitchRole('patient')}
            className="w-full h-14 flex flex-col items-center justify-center rounded-xl text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-all group"
            title="Modo Paciente"
          >
            <UserIcon className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
            <span className="leading-none">Paciente</span>
          </Button>

          {/* Logout */}
          <Button
            variant="ghost"
            onClick={onLogout}
            className="w-full h-14 flex flex-col items-center justify-center rounded-xl text-xs font-medium text-muted-foreground hover:bg-red-50 hover:text-destructive transition-all group"
            title="Sair"
          >
            <LogOut className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
            <span className="leading-none">Logout</span>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-[88px]">
        <div className="max-w-[1400px] mx-auto px-8 py-8">
          <div className="animate-fadeIn">
            {activeTab === 'home' && <ProfessionalHome user={user} />}
            {activeTab === 'agenda' && <AgendaManagement />}
            {activeTab === 'clients' && <ClientManagement />}
            {activeTab === 'records' && <MedicalRecords />}
            {activeTab === 'financial' && <FinancialModule />}
            {activeTab === 'settings' && <ProfessionalSettings user={user} />}
          </div>
        </div>
      </main>
    </div>
  );
}
