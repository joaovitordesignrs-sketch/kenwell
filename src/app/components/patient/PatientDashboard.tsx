import { useState } from 'react';
import { Home, Calendar, FileText, Settings, LogOut, Search, User as UserIcon } from 'lucide-react';
import { User } from '../../types';
import { Button } from '../ui/button';
import { PatientHome } from './PatientHome';
import { SearchProfessionals } from './SearchProfessionals';
import { MyAppointments } from './MyAppointments';
import { PatientMedicalRecords } from './PatientMedicalRecords';
import { PatientSettings } from './PatientSettings';
import { ProfessionalProfile } from './ProfessionalProfile';
import { KenwellLogo } from '../shared/KenwellLogo';

interface Professional {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  reviews: number;
  photo: string;
  location: string;
  price: number;
  tags: string[];
  available: boolean;
  featured: boolean;
}

interface PatientDashboardProps {
  user: User;
  onLogout: () => void;
  onSwitchRole: (role: 'patient' | 'professional') => void;
}

type TabId = 'home' | 'search' | 'appointments' | 'records' | 'settings' | 'profile';

export function PatientDashboard({ user, onLogout, onSwitchRole }: PatientDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);

  const handleViewProfile = (professional: Professional) => {
    setSelectedProfessional(professional);
    setActiveTab('profile');
  };

  const handleBackFromProfile = () => {
    setSelectedProfessional(null);
    setActiveTab('search');
  };

  const tabs = [
    { id: 'home' as TabId, label: 'Início', icon: Home },
    { id: 'search' as TabId, label: 'Buscar', icon: Search },
    { id: 'appointments' as TabId, label: 'Consultas', icon: Calendar },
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
                className={`relative w-full h-14 flex flex-col items-center justify-center rounded-xl text-xs font-medium transition-all duration-200 group ${
                  activeTab === item.id
                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
                title={item.label}
                variant={null as never}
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
          {/* Switch to Professional */}
          <Button
            onClick={() => onSwitchRole('professional')}
            className="w-full h-14 flex flex-col items-center justify-center rounded-xl text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-all group"
            title="Modo Profissional"
            variant={null as never}
          >
            <UserIcon className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
            <span className="leading-none">Pro</span>
          </Button>

          {/* Logout */}
          <Button
            onClick={onLogout}
            className="w-full h-14 flex flex-col items-center justify-center rounded-xl text-xs font-medium text-muted-foreground hover:bg-destructive-light hover:text-destructive transition-all group"
            title="Sair"
            variant={null as never}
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
            {activeTab === 'home' && <PatientHome user={user} onNavigateToSearch={() => setActiveTab('search')} onNavigateToAppointments={() => setActiveTab('appointments')} onViewProfile={handleViewProfile} />}
            {activeTab === 'search' && <SearchProfessionals onViewProfile={handleViewProfile} />}
            {activeTab === 'appointments' && <MyAppointments />}
            {activeTab === 'settings' && <PatientSettings user={user} />}
            {activeTab === 'profile' && selectedProfessional && (
              <ProfessionalProfile 
                professional={selectedProfessional} 
                onBack={handleBackFromProfile} 
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}