import { useState } from 'react';
import { Welcome } from './components/Welcome';
import { Login } from './components/Login';
import { PatientDashboard } from './components/patient/PatientDashboard';
import { ProfessionalDashboard } from './components/professional/ProfessionalDashboard';
import { CompanyDashboard } from './components/company/CompanyDashboard';
import { CompanyOnboarding } from './components/company/CompanyOnboarding';
import { mockPatient, mockProfessional } from './data/mockData';
import { User } from './types';

type UserRole = 'patient' | 'professional' | 'company';
type AppView = 'welcome' | 'login' | 'onboarding' | 'dashboard';

export function MainApp() {
  const [currentView, setCurrentView] = useState<AppView>('welcome');
  const [userRole, setUserRole] = useState<UserRole>('patient');
  const [currentUser, setCurrentUser] = useState<User>(mockPatient);

  const handleSelectRole = (role: UserRole) => {
    setUserRole(role);
    
    // Set appropriate user data
    if (role === 'patient') {
      setCurrentUser(mockPatient);
    } else if (role === 'professional') {
      setCurrentUser(mockProfessional);
    } else {
      setCurrentUser({ ...mockPatient, name: 'Empresa Demo' });
    }
    
    // Go to onboarding for company, directly to dashboard for others
    if (role === 'company') {
      setCurrentView('onboarding');
    } else {
      setCurrentView('dashboard');
    }
  };

  const handleShowLogin = () => {
    setCurrentView('login');
  };

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    if (role === 'patient') {
      setCurrentUser(mockPatient);
    } else if (role === 'professional') {
      setCurrentUser(mockProfessional);
    } else {
      setCurrentUser({ ...mockPatient, name: 'Empresa Demo' });
    }
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentView('welcome');
  };

  const switchRole = (role: UserRole) => {
    setUserRole(role);
    if (role === 'patient') {
      setCurrentUser(mockPatient);
    } else if (role === 'professional') {
      setCurrentUser(mockProfessional);
    } else {
      setCurrentUser({ ...mockPatient, name: 'Empresa Demo' });
    }
  };

  // Welcome screen
  if (currentView === 'welcome') {
    return <Welcome onSelectRole={handleSelectRole} onShowLogin={handleShowLogin} />;
  }

  // Login screen
  if (currentView === 'login') {
    return <Login onLogin={handleLogin} onBack={() => setCurrentView('welcome')} />;
  }

  // Company onboarding
  if (currentView === 'onboarding' && userRole === 'company') {
    return (
      <CompanyOnboarding
        companyName="Empresa Demo"
        onComplete={() => setCurrentView('dashboard')}
        onSkip={() => setCurrentView('dashboard')}
      />
    );
  }

  // Dashboard
  return (
    <>
      {userRole === 'patient' ? (
        <PatientDashboard user={currentUser} onLogout={handleLogout} onSwitchRole={switchRole} />
      ) : userRole === 'professional' ? (
        <ProfessionalDashboard user={currentUser} onLogout={handleLogout} onSwitchRole={switchRole} />
      ) : (
        <CompanyDashboard user={currentUser} onLogout={handleLogout} onSwitchRole={switchRole} />
      )}
    </>
  );
}