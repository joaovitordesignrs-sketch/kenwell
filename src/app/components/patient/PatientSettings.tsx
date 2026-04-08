import { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Bell, Lock, Shield, Eye, EyeOff, Camera, Check, CreditCard, HelpCircle, LogOut, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface PatientSettingsProps {
  user: {
    name: string;
    email: string;
    photo: string;
  };
}

type SettingsTab = 'profile' | 'security' | 'notifications' | 'privacy';

export function PatientSettings({ user }: PatientSettingsProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  const [showPassword, setShowPassword] = useState(false);

  const tabs = [
    { id: 'profile' as SettingsTab, label: 'Perfil', icon: User },
    { id: 'security' as SettingsTab, label: 'Segurança', icon: Lock },
    { id: 'notifications' as SettingsTab, label: 'Notificações', icon: Bell },
    { id: 'privacy' as SettingsTab, label: 'Privacidade', icon: Shield },
  ];

  return (
    <div className="space-y-6 animate-fadeIn max-w-[1200px]">
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold text-foreground leading-[40px] tracking-[-0.022em] mb-2">
          Configurações
        </h1>
        <p className="text-sm text-muted-foreground leading-[22px] tracking-[-0.011em]">
          Gerencie suas preferências e informações pessoais
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-2xl border border-border p-3 shadow-sm">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <Button
                    key={tab.id}
                    variant={activeTab === tab.id ? 'default' : 'ghost'}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full justify-start gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? 'shadow-lg shadow-[#10B981]/20'
                        : 'text-muted-foreground hover:bg-background'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </Button>
                );
              })}
            </nav>

            {/* Danger Zone */}
            <div className="mt-6 pt-6 border-t border-border">
              <Button variant="ghost" className="w-full justify-start gap-3 px-4 py-3 rounded-lg text-sm font-medium text-destructive hover:bg-destructive-light transition-all">
                <LogOut className="w-4 h-4" />
                Sair
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Profile Photo */}
              <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-6">Foto de Perfil</h3>

                <div className="flex items-center gap-6">
                  <div className="relative group">
                    <img
                      src={user.photo}
                      alt={user.name}
                      className="w-24 h-24 rounded-full object-cover shadow-lg ring-4 ring-background"
                    />
                    <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                      <Camera className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground font-medium mb-2">
                      {user.name}
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">
                      JPG, PNG ou GIF. Máximo 2MB.
                    </p>
                    <div className="flex items-center gap-3">
                      <Button className="h-[40px] px-5 rounded-md text-sm">
                        <Camera className="w-4 h-4" />
                        Alterar Foto
                      </Button>
                      <Button variant="outline" className="h-[40px] px-5 text-destructive border-2 border-destructive-light rounded-md text-sm hover:bg-destructive-light">
                        Remover
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Information */}
              <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-6">Informações Pessoais</h3>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                        Nome Completo
                      </label>
                      <Input
                        type="text"
                        defaultValue={user.name}
                        className="h-[44px] px-4 rounded-md text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                        E-mail
                      </label>
                      <Input
                        type="email"
                        defaultValue={user.email}
                        className="h-[44px] px-4 rounded-md text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                        Telefone
                      </label>
                      <Input
                        type="tel"
                        placeholder="(11) 99999-9999"
                        className="h-[44px] px-4 rounded-md text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                        Data de Nascimento
                      </label>
                      <Input
                        type="date"
                        className="h-[44px] px-4 rounded-md text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                      Endereço
                    </label>
                    <Input
                      type="text"
                      placeholder="Rua, número, bairro, cidade - UF"
                      className="h-[44px] px-4 rounded-md text-sm"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-border">
                  <Button variant="outline" className="h-[44px] px-6 rounded-md text-sm">
                    Cancelar
                  </Button>
                  <Button className="h-[44px] px-6 rounded-md text-sm">
                    <Check className="w-4 h-4" />
                    Salvar Alterações
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              {/* Change Password */}
              <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">Alterar Senha</h3>
                    <p className="text-sm text-muted-foreground">
                      Mantenha sua conta segura com uma senha forte
                    </p>
                  </div>
                  <Lock className="w-5 h-5 text-primary" />
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                      Senha Atual
                    </label>
                    <div className="relative">
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        className="h-[44px] px-4 pr-12 rounded-md text-sm"
                      />
                      <button
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                        Nova Senha
                      </label>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        className="h-[44px] px-4 rounded-md text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                        Confirmar Nova Senha
                      </label>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        className="h-[44px] px-4 rounded-md text-sm"
                      />
                    </div>
                  </div>

                  <div className="bg-background rounded-lg p-4 border border-border">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      💡 <strong>Dica:</strong> Use uma senha com pelo menos 8 caracteres, incluindo letras maiúsculas, minúsculas, números e símbolos.
                    </p>
                  </div>
                </div>

                <div className="flex justify-end mt-6">
                  <Button className="h-[44px] px-6 rounded-md text-sm">
                    Atualizar Senha
                  </Button>
                </div>
              </div>

              {/* Two-Factor Authentication */}
              <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">Autenticação em Dois Fatores</h3>
                    <p className="text-sm text-muted-foreground">
                      Adicione uma camada extra de segurança à sua conta
                    </p>
                  </div>
                  <Shield className="w-5 h-5 text-primary" />
                </div>

                <div className="flex items-center justify-between py-4 px-5 bg-background rounded-lg border border-border">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary-lightest rounded-full flex items-center justify-center">
                      <Shield className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Status: Desativado</p>
                      <p className="text-xs text-muted-foreground">Ative para maior segurança</p>
                    </div>
                  </div>
                  <Button className="h-[40px] px-5 rounded-md text-sm">
                    Ativar
                  </Button>
                </div>
              </div>

              {/* Active Sessions */}
              <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-6">Sessões Ativas</h3>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-card rounded-full flex items-center justify-center border border-border">
                        💻
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Chrome em Windows</p>
                        <p className="text-xs text-muted-foreground">São Paulo, Brasil • Agora</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-primary bg-primary-lightest px-3 py-1 rounded-full">
                      Atual
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Preferências de Notificação</h3>
                  <p className="text-sm text-muted-foreground">
                    Escolha como e quando você deseja ser notificado
                  </p>
                </div>
                <Bell className="w-5 h-5 text-primary" />
              </div>

              <div className="space-y-1">
                {[
                  {
                    label: 'Lembretes de Consultas',
                    description: 'Receba lembretes 24h e 1h antes das consultas',
                    defaultChecked: true,
                  },
                  {
                    label: 'Novos Profissionais',
                    description: 'Seja notificado sobre novos profissionais que correspondam ao seu perfil',
                    defaultChecked: true,
                  },
                  {
                    label: 'Mensagens',
                    description: 'Notificações de novas mensagens dos profissionais',
                    defaultChecked: true,
                  },
                  {
                    label: 'Atualizações de Prontuário',
                    description: 'Quando profissionais adicionarem novas anotações',
                    defaultChecked: true,
                  },
                  {
                    label: 'Dicas de Bem-Estar',
                    description: 'Receba sugestões e conteúdos sobre saúde mental',
                    defaultChecked: false,
                  },
                  {
                    label: 'Promoções e Novidades',
                    description: 'Ofertas especiais e atualizações da plataforma',
                    defaultChecked: false,
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between py-5 border-b border-secondary last:border-0">
                    <div className="flex-1 pr-4">
                      <p className="text-sm font-medium text-foreground mb-1">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked={item.defaultChecked} />
                      <div className="w-11 h-6 bg-border peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-ring/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-border">
                <Button variant="outline" className="h-[44px] px-6 rounded-md text-sm">
                  Cancelar
                </Button>
                <Button className="h-[44px] px-6 rounded-md text-sm">
                  Salvar Preferências
                </Button>
              </div>
            </div>
          )}

          {/* Privacy Tab */}
          {activeTab === 'privacy' && (
            <div className="space-y-6">
              {/* Privacy Settings */}
              <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">Configurações de Privacidade</h3>
                    <p className="text-sm text-muted-foreground">
                      Controle quem pode ver suas informações
                    </p>
                  </div>
                  <Shield className="w-5 h-5 text-primary" />
                </div>

                <div className="space-y-5">
                  {[
                    { label: 'Perfil Público', description: 'Permitir que profissionais vejam seu perfil básico' },
                    { label: 'Histórico de Consultas', description: 'Compartilhar histórico com novos profissionais' },
                    { label: 'Status Online', description: 'Mostrar quando você está online na plataforma' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-4 border-b border-secondary last:border-0">
                      <div>
                        <p className="text-sm font-medium text-foreground mb-1">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked={index === 0} />
                        <div className="w-11 h-6 bg-border peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-ring/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Data Management */}
              <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-6">Gerenciamento de Dados</h3>

                <div className="space-y-4">
                  <button className="w-full flex items-center justify-between p-5 bg-background rounded-lg border border-border hover:border-primary transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-card rounded-full flex items-center justify-center border border-border group-hover:border-primary transition-all">
                        📥
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-medium text-foreground">Baixar Meus Dados</p>
                        <p className="text-xs text-muted-foreground">Exporte todas as suas informações</p>
                      </div>
                    </div>
                    <HelpCircle className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </button>

                  <button className="w-full flex items-center justify-between p-5 bg-[#FEF2F2] rounded-lg border border-destructive-light hover:border-destructive transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-card rounded-full flex items-center justify-center border border-destructive-light group-hover:border-destructive transition-all">
                        <Trash2 className="w-5 h-5 text-destructive" />
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-medium text-destructive">Excluir Conta</p>
                        <p className="text-xs text-destructive/70">Remova permanentemente sua conta e dados</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
