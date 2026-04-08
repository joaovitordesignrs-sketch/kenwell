import {
  Users,
  TrendingUp,
  Calendar,
  DollarSign,
  AlertCircle,
  CheckCircle,
  ArrowUpRight,
  Activity,
  Heart,
  Clock
} from 'lucide-react';
import { User } from '../../types';
import { Button } from '../ui/button';

interface CompanyHomeProps {
  user: User;
  onNavigate: (tab: 'employees' | 'analytics' | 'billing' | 'settings') => void;
}

export function CompanyHome({ user, onNavigate }: CompanyHomeProps) {
  const companyName = user.name || 'Empresa';

  // Mock data
  const stats = {
    totalEmployees: 245,
    activeUsers: 187,
    utilizationRate: 76.3,
    sessionsThisMonth: 342,
    avgSessionsPerUser: 1.8,
    monthlyCost: 18375.00,
    costPerEmployee: 75.00,
    sessionsUsed: 342,
    sessionsAvailable: 1960, // 245 employees × 8 sessions/month
    sessionsRemaining: 1618
  };

  const recentActivity = [
    { id: 1, type: 'new', name: 'Maria Silva', action: 'ativou a conta', time: '2 min atrás' },
    { id: 2, type: 'session', name: 'João Santos', action: 'agendou sessão', time: '15 min atrás' },
    { id: 3, type: 'complete', name: 'Ana Costa', action: 'completou sessão', time: '1 hora atrás' },
    { id: 4, type: 'new', name: 'Pedro Lima', action: 'ativou a conta', time: '2 horas atrás' },
  ];

  const alerts = [
    {
      id: 1,
      type: 'warning',
      title: 'Taxa de utilização abaixo da média',
      description: 'Departamento de TI com apenas 45% de adesão',
      action: 'Ver detalhes'
    },
    {
      id: 2,
      type: 'info',
      title: '15 colaboradores pendentes de ativação',
      description: 'Envie lembretes para aumentar o engajamento',
      action: 'Enviar convites'
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground leading-[40px] tracking-[-0.022em] mb-2">
          Olá, {companyName}! 👋
        </h1>
        <p className="text-sm text-muted-foreground leading-[22px] tracking-[-0.011em]">
          Aqui está uma visão geral do bem-estar dos seus colaboradores
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Total Employees */}
        <div className="bg-card rounded-xl p-5 border border-border hover:shadow-lg transition-all">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 bg-info-light rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-info" />
            </div>
            <span className="text-xs text-primary font-semibold flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" />
              +12
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Total de Colaboradores</p>
          <p className="text-3xl font-semibold text-foreground">{stats.totalEmployees}</p>
        </div>

        {/* Active Users */}
        <div className="bg-card rounded-xl p-5 border border-border hover:shadow-lg transition-all">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 bg-primary-lightest rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs text-primary font-semibold">
              {stats.utilizationRate}%
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Usuários Ativos</p>
          <p className="text-3xl font-semibold text-foreground">{stats.activeUsers}</p>
        </div>

        {/* Sessions This Month */}
        <div className="bg-card rounded-xl p-5 border border-border hover:shadow-lg transition-all">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 bg-warning-light rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-warning" />
            </div>
            <span className="text-xs text-primary font-semibold flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" />
              +8%
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Sessões neste mês</p>
          <p className="text-3xl font-semibold text-foreground">{stats.sessionsThisMonth}</p>
        </div>

        {/* Monthly Cost */}
        <div className="bg-card rounded-xl p-5 border border-border hover:shadow-lg transition-all">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 bg-purple-light rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-purple" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Custo Mensal</p>
          <p className="text-3xl font-semibold text-foreground">
            R$ {stats.monthlyCost.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Sessions Overview Banner */}
      <div className="bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-6 mb-6 text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-1">Sessões Disponíveis</h3>
            <p className="text-sm opacity-90">Acompanhe o uso do benefício este mês</p>
          </div>
          <div className="flex items-center gap-8">
            <div>
              <p className="text-sm opacity-80 mb-1">Utilizadas</p>
              <p className="text-3xl font-bold">{stats.sessionsUsed}</p>
            </div>
            <div className="h-12 w-px bg-white/30" />
            <div>
              <p className="text-sm opacity-80 mb-1">Restantes</p>
              <p className="text-3xl font-bold">{stats.sessionsRemaining}</p>
            </div>
            <div className="h-12 w-px bg-white/30" />
            <div>
              <p className="text-sm opacity-80 mb-1">Total Disponível</p>
              <p className="text-3xl font-bold">{stats.sessionsAvailable}</p>
            </div>
          </div>
        </div>
        {/* Progress bar */}
        <div className="mt-6 h-3 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-500"
            style={{ width: `${(stats.sessionsUsed / stats.sessionsAvailable) * 100}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-2">
          <p className="text-xs opacity-75">
            {((stats.sessionsUsed / stats.sessionsAvailable) * 100).toFixed(1)}% utilizado
          </p>
          <p className="text-xs opacity-75">
            Média de {stats.avgSessionsPerUser} sessões por colaborador
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Left Column - Charts and Stats */}
        <div className="lg:col-span-2 space-y-6">
          {/* Utilization Chart */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  Taxa de Utilização
                </h3>
                <p className="text-sm text-muted-foreground">
                  Últimos 6 meses
                </p>
              </div>
              <Button
                onClick={() => onNavigate('analytics')}
                className="text-sm text-primary font-medium hover:underline flex items-center gap-1"
                variant="ghost"
              >
                Ver detalhes
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Button>
            </div>

            {/* Simple bar chart visualization */}
            <div className="space-y-3">
              {[
                { month: 'Jan', value: 68, label: '68%' },
                { month: 'Fev', value: 72, label: '72%' },
                { month: 'Mar', value: 65, label: '65%' },
                { month: 'Abr', value: 71, label: '71%' },
                { month: 'Mai', value: 74, label: '74%' },
                { month: 'Jun', value: 76, label: '76%' },
              ].map((item) => (
                <div key={item.month} className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-8">{item.month}</span>
                  <div className="flex-1 h-8 bg-secondary rounded-sm overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-primary-dark rounded-sm flex items-center justify-end px-3"
                      style={{ width: `${item.value}%` }}
                    >
                      <span className="text-xs text-white font-semibold">{item.label}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts */}
          {alerts.length > 0 && (
            <div className="bg-card rounded-2xl p-6 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Alertas e Recomendações
              </h3>
              <div className="space-y-3">
                {alerts.map(alert => (
                  <div
                    key={alert.id}
                    className={`p-4 rounded-lg border-l-4 ${
                      alert.type === 'warning'
                        ? 'bg-warning-light border-[#F59E0B]'
                        : 'bg-info-light border-[#3B82F6]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className={`w-5 h-5 flex-shrink-0 ${
                        alert.type === 'warning' ? 'text-warning' : 'text-info'
                      }`} />
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-foreground mb-1">
                          {alert.title}
                        </h4>
                        <p className="text-sm text-foreground-secondary mb-2">
                          {alert.description}
                        </p>
                        <Button variant="ghost" className="text-xs font-semibold text-primary hover:underline p-0 h-auto">
                          {alert.action}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Activity and Quick Actions */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Ações Rápidas
            </h3>
            <div className="space-y-2">
              {[
                { icon: Users, label: 'Adicionar Colaboradores', tab: 'employees' as const, color: 'bg-info-light text-info' },
                { icon: Activity, label: 'Ver Analytics', tab: 'analytics' as const, color: 'bg-primary-lightest text-primary' },
                { icon: DollarSign, label: 'Relatório Financeiro', tab: 'billing' as const, color: 'bg-purple-light text-purple' },
              ].map((action, i) => {
                const Icon = action.icon;
                return (
                  <Button
                    key={i}
                    onClick={() => onNavigate(action.tab)}
                    variant="ghost"
                    className="w-full p-4 rounded-lg bg-background hover:bg-secondary transition-all flex items-center gap-3 group h-auto justify-start"
                  >
                    <div className={`w-10 h-10 ${action.color} rounded-md flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {action.label}
                    </span>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Atividade Recente
            </h3>
            <div className="space-y-4">
              {recentActivity.map(activity => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    activity.type === 'new'
                      ? 'bg-info-light'
                      : activity.type === 'session'
                      ? 'bg-warning-light'
                      : 'bg-primary-lightest'
                  }`}>
                    {activity.type === 'new' && <Users className="w-4 h-4 text-info" />}
                    {activity.type === 'session' && <Calendar className="w-4 h-4 text-warning" />}
                    {activity.type === 'complete' && <CheckCircle className="w-4 h-4 text-primary" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground">
                      <span className="font-semibold">{activity.name}</span> {activity.action}
                    </p>
                    <p className="text-xs text-placeholder">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Health Score */}
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-6 text-white">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-5 h-5" />
              <h3 className="text-base font-semibold">
                Índice de Bem-Estar
              </h3>
            </div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-[48px] font-bold leading-none">8.2</span>
              <span className="text-lg opacity-80 mb-2">/10</span>
            </div>
            <p className="text-sm opacity-90">
              +0.4 pontos em relação ao mês anterior
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
