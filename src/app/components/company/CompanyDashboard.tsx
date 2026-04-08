import { useState } from 'react';
import {
  Building2,
  Users,
  BarChart3,
  Settings,
  LogOut,
  DollarSign,
  User as UserIcon,
  Home,
  FileText,
  Briefcase
} from 'lucide-react';
import { User } from '../../types';
import { CompanyHome } from './CompanyHome';
import { EmployeeManagement } from './EmployeeManagement';
import { DepartmentManagement } from './DepartmentManagement';
import { CompanyAnalytics } from './CompanyAnalytics';
import { CompanyBilling } from './CompanyBilling';
import { CompanySettings } from './CompanySettings';
import { KenwellLogo } from '../shared/KenwellLogo';
import { Button } from '../ui/button';

interface CompanyDashboardProps {
  user: User;
  onLogout: () => void;
  onSwitchRole: (role: 'patient' | 'professional' | 'company') => void;
}

type TabId = 'home' | 'employees' | 'departments' | 'analytics' | 'billing' | 'settings';

export function CompanyDashboard({ user, onLogout, onSwitchRole }: CompanyDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabId>('home');

  const tabs = [
    { id: 'home' as TabId, label: 'Início', icon: Home },
    { id: 'employees' as TabId, label: 'Colaboradores', icon: Users },
    { id: 'departments' as TabId, label: 'Departamentos', icon: Briefcase },
    { id: 'analytics' as TabId, label: 'Analytics', icon: BarChart3 },
    { id: 'billing' as TabId, label: 'Financeiro', icon: DollarSign },
    { id: 'settings' as TabId, label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-[88px] bg-card/80 backdrop-blur-xl border-r border-border/50 flex flex-col items-center py-6 fixed h-screen left-0 top-0 shadow-sm z-50">
        {/* Logo */}
        <div className="mb-10 group cursor-pointer">
          <KenwellLogo size="lg" showText={false} />
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-2 w-full px-3">
          {tabs.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                variant="ghost"
                className={`relative w-full h-14 flex flex-col items-center justify-center rounded-xl text-xs font-medium transition-all duration-200 group ${
                  activeTab === item.id
                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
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
          {/* Logout */}
          <Button
            onClick={onLogout}
            variant="ghost"
            className="w-full h-14 flex flex-col items-center justify-center rounded-xl text-xs font-medium text-muted-foreground hover:bg-destructive-light hover:text-destructive transition-all group"
            title="Sair"
          >
            <LogOut className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
            <span className="leading-none">Logout</span>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-[88px]">
        <div className="max-w-[1600px] mx-auto px-8 py-8">
          <div className="animate-fadeIn">
            {activeTab === 'home' && <CompanyHome user={user} onNavigate={setActiveTab} />}
            {activeTab === 'employees' && <EmployeeManagement />}
            {activeTab === 'departments' && <DepartmentManagement />}
            {activeTab === 'analytics' && <CompanyAnalytics />}
            {activeTab === 'billing' && <CompanyBilling />}
            {activeTab === 'settings' && <CompanySettings user={user} />}
          </div>
        </div>
      </main>
    </div>
  );
}
