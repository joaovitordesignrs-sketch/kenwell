import { useState } from 'react';
import { User, Mail, Phone, MapPin, Briefcase, Award, Lock, Bell, Shield, Eye, EyeOff, Camera, Check, CreditCard, DollarSign, Globe, Video, MapPinIcon, HelpCircle, LogOut, Trash2, Calendar, Clock, Plus, X } from 'lucide-react';
import { ScheduleBuilder } from './ScheduleBuilder';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface ProfessionalSettingsProps {
  user: {
    name: string;
    email: string;
    photo: string;
  };
}

type SettingsTab = 'profile' | 'professional' | 'schedule' | 'security' | 'notifications' | 'privacy';

export function ProfessionalSettings({ user }: ProfessionalSettingsProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  const [showPassword, setShowPassword] = useState(false);

  const tabs = [
    { id: 'profile' as SettingsTab, label: 'Perfil', icon: User },
    { id: 'professional' as SettingsTab, label: 'Profissional', icon: Briefcase },
    { id: 'schedule' as SettingsTab, label: 'Agenda', icon: Calendar },
    { id: 'security' as SettingsTab, label: 'Segurança', icon: Lock },
    { id: 'notifications' as SettingsTab, label: 'Notificações', icon: Bell },
    { id: 'privacy' as SettingsTab, label: 'Privacidade', icon: Shield },
  ];

  return (
    <div className="space-y-6 animate-fadeIn max-w-[1200px]">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground leading-[40px] tracking-[-0.022em] mb-2">
          Configurações
        </h1>
        <p className="text-sm text-muted-foreground leading-[22px] tracking-[-0.011em]">
          Gerencie seu perfil profissional e preferências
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
                    onClick={() => setActiveTab(tab.id)}
                    variant={activeTab === tab.id ? "default" : "ghost"}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary text-white shadow-lg shadow-primary/20'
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
              <Button variant="ghost" className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-destructive hover:bg-destructive-light transition-all">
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
                      <Button className="h-[40px] px-5 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary-dark transition-all flex items-center gap-2">
                        <Camera className="w-4 h-4" />
                        Alterar Foto
                      </Button>
                      <Button variant="outline" className="h-[40px] px-5 bg-card text-destructive border-2 border-destructive-light rounded-md text-sm font-medium hover:bg-destructive-light transition-all">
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
                        className="w-full h-[44px] px-4 bg-card border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                        E-mail
                      </label>
                      <Input
                        type="email"
                        defaultValue={user.email}
                        className="w-full h-[44px] px-4 bg-card border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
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
                        className="w-full h-[44px] px-4 bg-card border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                        Localização
                      </label>
                      <Input
                        type="text"
                        placeholder="Cidade, Estado"
                        className="w-full h-[44px] px-4 bg-card border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-border">
                  <Button variant="outline" className="h-[44px] px-6 bg-card text-muted-foreground border border-border rounded-md text-sm font-medium hover:bg-background transition-all">
                    Cancelar
                  </Button>
                  <Button className="h-[44px] px-6 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary-dark transition-all flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    Salvar Alterações
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Professional Tab */}
          {activeTab === 'professional' && (
            <div className="space-y-6">
              {/* Professional Info */}
              <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">Informações Profissionais</h3>
                    <p className="text-sm text-muted-foreground">
                      Configure seus dados profissionais e credenciais
                    </p>
                  </div>
                  <Briefcase className="w-5 h-5 text-primary" />
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                        Especialidade Principal
                      </label>
                      <select className="w-full h-[44px] px-4 bg-card border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all">
                        <option>Psicologia Clínica</option>
                        <option>Psiquiatria</option>
                        <option>Terapia Cognitivo-Comportamental</option>
                        <option>Psicanálise</option>
                        <option>Psicologia Infantil</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                        Registro Profissional
                      </label>
                      <Input
                        type="text"
                        placeholder="Ex: CRP 06/12345"
                        className="w-full h-[44px] px-4 bg-card border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                      Biografia Profissional
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Conte um pouco sobre sua experiência, abordagem terapêutica e áreas de atuação..."
                      className="w-full px-4 py-3 bg-card border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all resize-none"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground-secondary mb-3 block">
                      Especialidades Adicionais
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Ansiedade', 'Depressão', 'Relacionamentos', 'Trauma', 'TDAH'].map((spec) => (
                        <Button
                          key={spec}
                          variant="outline"
                          className="h-[36px] px-4 bg-background text-muted-foreground border border-border rounded-sm text-sm font-medium hover:border-primary hover:text-primary hover:bg-primary-lightest transition-all"
                        >
                          {spec}
                        </Button>
                      ))}
                      <Button className="h-[36px] px-4 bg-primary-lightest text-primary border border-primary rounded-sm text-sm font-medium hover:bg-primary hover:text-white transition-all">
                        + Adicionar
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-border">
                  <Button variant="outline" className="h-[44px] px-6 bg-card text-muted-foreground border border-border rounded-md text-sm font-medium hover:bg-background transition-all">
                    Cancelar
                  </Button>
                  <Button className="h-[44px] px-6 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary-dark transition-all">
                    Salvar Alterações
                  </Button>
                </div>
              </div>

              {/* Service Settings */}
              <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">Configurações de Atendimento</h3>
                    <p className="text-sm text-muted-foreground">
                      Defina como você atende seus pacientes
                    </p>
                  </div>
                  <Video className="w-5 h-5 text-primary" />
                </div>

                <div className="space-y-6">
                  {/* Modalidade */}
                  <div>
                    <label className="text-sm font-semibold text-foreground-secondary mb-3 block">
                      Modalidade de Atendimento
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <Button variant="outline" className="flex items-center gap-3 h-[56px] px-5 bg-primary-lightest text-primary border-2 border-primary rounded-lg text-sm font-medium transition-all">
                        <div className="w-8 h-8 bg-card rounded-full flex items-center justify-center">
                          💻
                        </div>
                        <div className="text-left">
                          <p className="font-semibold">Online</p>
                          <p className="text-xs opacity-80">Videochamada</p>
                        </div>
                      </Button>
                      <Button variant="outline" className="flex items-center gap-3 h-[56px] px-5 bg-background text-muted-foreground border-2 border-border rounded-lg text-sm font-medium hover:border-primary hover:text-primary transition-all">
                        <div className="w-8 h-8 bg-card rounded-full flex items-center justify-center border border-border">
                          🏥
                        </div>
                        <div className="text-left">
                          <p className="font-semibold">Presencial</p>
                          <p className="text-xs opacity-80">Consultório</p>
                        </div>
                      </Button>
                    </div>
                  </div>

                  {/* Pricing */}
                  <div>
                    <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                      Valor da Sessão
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
                      <Input
                        type="number"
                        placeholder="200"
                        min="0"
                        className="w-full h-[52px] pl-12 pr-4 bg-card border-2 border-border rounded-lg text-lg font-semibold text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                      />
                    </div>
                    <div className="flex items-center gap-2 mt-3 px-4 py-3 bg-background rounded-md border border-border">
                      <HelpCircle className="w-4 h-4 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">
                        Média no mercado: <strong className="text-foreground">R$ 150 – R$ 350</strong> por sessão
                      </p>
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div>
                    <label className="text-sm font-semibold text-foreground-secondary mb-3 block">
                      Formas de Pagamento
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {[
                        { name: 'PIX', icon: '💚', selected: true },
                        { name: 'Cartão', icon: '💳', selected: true },
                        { name: 'Boleto', icon: '📄', selected: false },
                        { name: 'Dinheiro', icon: '💵', selected: false },
                      ].map((method) => (
                        <Button
                          key={method.name}
                          variant="outline"
                          className={`h-[48px] px-4 rounded-md text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                            method.selected
                              ? 'bg-primary-lightest text-primary border-2 border-primary'
                              : 'bg-background text-muted-foreground border border-border hover:border-primary'
                          }`}
                        >
                          <span>{method.icon}</span>
                          {method.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-border">
                  <Button variant="outline" className="h-[44px] px-6 bg-card text-muted-foreground border border-border rounded-md text-sm font-medium hover:bg-background transition-all">
                    Cancelar
                  </Button>
                  <Button className="h-[44px] px-6 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary-dark transition-all">
                    Salvar Configurações
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Schedule Tab */}
          {activeTab === 'schedule' && (
            <div className="space-y-6">
              {/* Schedule Configuration */}
              <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">Configure sua Disponibilidade</h3>
                    <p className="text-sm text-muted-foreground">
                      Defina seus horários de atendimento e intervalos para cada dia da semana
                    </p>
                  </div>
                  <Calendar className="w-5 h-5 text-primary" />
                </div>

                <ScheduleBuilder
                  sessionDuration="50"
                  sessionInterval="15"
                  onSessionDurationChange={(duration) => console.log('Duration:', duration)}
                  onSessionIntervalChange={(interval) => console.log('Interval:', interval)}
                />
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
                        className="w-full h-[44px] px-4 pr-12 bg-card border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                      />
                      <Button
                        onClick={() => setShowPassword(!showPassword)}
                        variant="ghost"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors p-0 h-auto"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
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
                        className="w-full h-[44px] px-4 bg-card border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                        Confirmar Nova Senha
                      </label>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        className="w-full h-[44px] px-4 bg-card border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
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
                  <Button className="h-[44px] px-6 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary-dark transition-all">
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
                  <Button className="h-[40px] px-5 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary-dark transition-all">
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
                    label: 'Novas Consultas',
                    description: 'Quando pacientes agendarem sessões com você',
                    defaultChecked: true,
                  },
                  {
                    label: 'Cancelamentos',
                    description: 'Receba alertas sobre cancelamentos de consultas',
                    defaultChecked: true,
                  },
                  {
                    label: 'Mensagens de Pacientes',
                    description: 'Notificações quando receber mensagens',
                    defaultChecked: true,
                  },
                  {
                    label: 'Lembretes de Consultas',
                    description: 'Lembretes 30 minutos antes das consultas',
                    defaultChecked: true,
                  },
                  {
                    label: 'Relatórios Financeiros',
                    description: 'Resumos semanais e mensais de pagamentos',
                    defaultChecked: true,
                  },
                  {
                    label: 'Atualizações da Plataforma',
                    description: 'Novidades e melhorias do sistema',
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
                <Button variant="outline" className="h-[44px] px-6 bg-card text-muted-foreground border border-border rounded-md text-sm font-medium hover:bg-background transition-all">
                  Cancelar
                </Button>
                <Button className="h-[44px] px-6 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary-dark transition-all">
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
                      Controle a visibilidade do seu perfil
                    </p>
                  </div>
                  <Shield className="w-5 h-5 text-primary" />
                </div>

                <div className="space-y-5">
                  {[
                    { label: 'Perfil Público', description: 'Permitir que pacientes vejam seu perfil na plataforma' },
                    { label: 'Disponibilidade Visível', description: 'Mostrar horários disponíveis publicamente' },
                    { label: 'Status Online', description: 'Mostrar quando você está online' },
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
                  <Button variant="outline" className="w-full flex items-center justify-between p-5 bg-background rounded-lg border border-border hover:border-primary transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-card rounded-full flex items-center justify-center border border-border group-hover:border-primary transition-all">
                        📥
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-medium text-foreground">Exportar Dados</p>
                        <p className="text-xs text-muted-foreground">Baixe todas as suas informações profissionais</p>
                      </div>
                    </div>
                    <HelpCircle className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Button>

                  <Button variant="outline" className="w-full flex items-center justify-between p-5 bg-destructive-light rounded-lg border border-destructive-light hover:border-destructive transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-card rounded-full flex items-center justify-center border border-destructive-light group-hover:border-destructive transition-all">
                        <Trash2 className="w-5 h-5 text-destructive" />
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-medium text-destructive">Excluir Conta</p>
                        <p className="text-xs text-destructive/70">Remova permanentemente sua conta e todos os dados</p>
                      </div>
                    </div>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
