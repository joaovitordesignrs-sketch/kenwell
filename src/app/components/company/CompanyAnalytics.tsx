import { useState } from 'react';
import {
  TrendingUp,
  Heart,
  AlertTriangle,
  ThumbsUp,
  Activity,
  Users,
  Calendar,
  Download,
  Filter,
  ChevronDown
} from 'lucide-react';
import { Button } from '../ui/button';

export function CompanyAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  // Mock data
  const wellbeingScore = {
    current: 8.2,
    previous: 7.8,
    trend: 'up' as const,
    change: 0.4
  };

  const departmentScores = [
    { name: 'Tecnologia', score: 8.5, employees: 45, trend: 'up', risk: 'low' },
    { name: 'Marketing', score: 7.9, employees: 32, trend: 'stable', risk: 'medium' },
    { name: 'Vendas', score: 7.2, employees: 28, trend: 'down', risk: 'high' },
    { name: 'RH', score: 8.8, employees: 15, trend: 'up', risk: 'low' },
    { name: 'Financeiro', score: 8.1, employees: 22, trend: 'up', risk: 'low' },
  ];

  const topConcerns = [
    { concern: 'Ansiedade', percentage: 42, count: 103, trend: '+5%' },
    { concern: 'Estresse', percentage: 38, count: 93, trend: '+12%' },
    { concern: 'Trabalho/Carreira', percentage: 28, count: 69, trend: '-3%' },
    { concern: 'Sono', percentage: 24, count: 59, trend: '+8%' },
    { concern: 'Relacionamentos', percentage: 18, count: 44, trend: 'stable' },
  ];

  const utilizationTrend = [
    { month: 'Jan', active: 165, sessions: 298 },
    { month: 'Fev', active: 172, sessions: 315 },
    { month: 'Mar', active: 180, sessions: 342 },
    { month: 'Abr', active: 175, sessions: 325 },
    { month: 'Mai', active: 183, sessions: 356 },
    { month: 'Jun', active: 187, sessions: 378 },
  ];

  const satisfactionData = {
    overall: 4.6,
    responses: 156,
    breakdown: [
      { stars: 5, count: 98, percentage: 62.8 },
      { stars: 4, count: 42, percentage: 26.9 },
      { stars: 3, count: 12, percentage: 7.7 },
      { stars: 2, count: 3, percentage: 1.9 },
      { stars: 1, count: 1, percentage: 0.6 },
    ]
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-3xl font-semibold text-foreground leading-[40px] tracking-[-0.022em] mb-2">
            People Analytics
          </h1>
          <p className="text-sm text-muted-foreground leading-[22px] tracking-[-0.011em]">
            Indicadores de bem-estar e engajamento dos colaboradores
          </p>
        </div>
        <div className="flex gap-2">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="h-[40px] px-4 bg-card border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring"
          >
            <option value="7d">Últimos 7 dias</option>
            <option value="30d">Últimos 30 dias</option>
            <option value="90d">Últimos 90 dias</option>
            <option value="1y">Último ano</option>
          </select>
          <Button className="h-[40px] px-4 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary-dark transition-all flex items-center gap-2">
            <Download className="w-4 h-4" />
            Exportar Relatório
          </Button>
        </div>
      </div>

      {/* Wellbeing Score Hero */}
      <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-8 mb-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-6 h-6" />
              <h2 className="text-xl font-semibold">Índice de Bem-Estar Geral</h2>
            </div>
            <div className="flex items-end gap-3 mb-2">
              <span className="text-[64px] font-bold leading-none">{wellbeingScore.current}</span>
              <span className="text-2xl opacity-80 mb-3">/10</span>
              <div className="mb-4 flex items-center gap-1 bg-white/20 px-3 py-1.5 rounded-sm">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-semibold">+{wellbeingScore.change}</span>
              </div>
            </div>
            <p className="text-sm opacity-90">
              Média baseada em questionários de triagem e feedbacks dos últimos 30 dias
            </p>
          </div>
          <div className="text-right">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
              <p className="text-sm opacity-80 mb-1">Comparado ao mês anterior</p>
              <p className="text-3xl font-bold">+{((wellbeingScore.change / wellbeingScore.previous) * 100).toFixed(1)}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Department Scores */}
        <div className="lg:col-span-2 bg-card rounded-2xl p-6 border border-border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">
              Bem-Estar por Departamento
            </h3>
            <Button variant="ghost" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1">
              <Filter className="w-4 h-4" />
              Filtrar
            </Button>
          </div>

          <div className="space-y-4">
            {departmentScores.map((dept) => (
              <div key={dept.name} className="p-4 bg-background rounded-lg hover:bg-secondary transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="text-sm font-semibold text-foreground">
                        {dept.name}
                      </h4>
                      <span className={`px-2 py-0.5 rounded-sm text-xs font-semibold ${
                        dept.risk === 'low'
                          ? 'bg-primary-lightest text-primary-dark'
                          : dept.risk === 'medium'
                          ? 'bg-warning-light text-[#D97706]'
                          : 'bg-[#FEE2E2] text-[#DC2626]'
                      }`}>
                        {dept.risk === 'low' ? 'Baixo Risco' : dept.risk === 'medium' ? 'Atenção' : 'Alto Risco'}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {dept.employees} colaboradores
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-foreground mb-0.5">
                      {dept.score}
                    </p>
                    <div className={`flex items-center gap-1 text-xs font-medium ${
                      dept.trend === 'up'
                        ? 'text-primary'
                        : dept.trend === 'down'
                        ? 'text-destructive'
                        : 'text-muted-foreground'
                    }`}>
                      {dept.trend === 'up' && <TrendingUp className="w-3 h-3" />}
                      {dept.trend === 'down' && <TrendingUp className="w-3 h-3 rotate-180" />}
                      {dept.trend === 'stable' && <Activity className="w-3 h-3" />}
                      {dept.trend === 'up' ? 'Melhorando' : dept.trend === 'down' ? 'Em queda' : 'Estável'}
                    </div>
                  </div>
                </div>

                {/* Score bar */}
                <div className="h-2 bg-border rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      dept.score >= 8
                        ? 'bg-primary'
                        : dept.score >= 6
                        ? 'bg-warning'
                        : 'bg-destructive'
                    }`}
                    style={{ width: `${dept.score * 10}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Concerns */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-6">
            Principais Demandas
          </h3>
          <div className="space-y-4">
            {topConcerns.map((item, index) => (
              <div key={item.concern}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center text-xs font-bold text-muted-foreground">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {item.concern}
                    </span>
                  </div>
                  <span className={`text-xs font-semibold ${
                    item.trend.startsWith('+') ? 'text-destructive' : item.trend.startsWith('-') ? 'text-primary' : 'text-muted-foreground'
                  }`}>
                    {item.trend}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground w-12 text-right">
                    {item.percentage}%
                  </span>
                </div>
                <p className="text-xs text-placeholder mt-1">
                  {item.count} colaboradores
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Utilization Trend */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-6">
            Evolução de Utilização
          </h3>
          <div className="space-y-4">
            {utilizationTrend.map((item) => (
              <div key={item.month}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-muted-foreground w-12">
                    {item.month}
                  </span>
                  <div className="flex-1 flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-muted-foreground">Usuários Ativos</span>
                        <span className="text-xs font-semibold text-foreground">{item.active}</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${(item.active / 245) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-muted-foreground">Sessões</span>
                        <span className="text-xs font-semibold text-foreground">{item.sessions}</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-info rounded-full"
                          style={{ width: `${(item.sessions / 400) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Satisfaction */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-6">
            Satisfação dos Colaboradores
          </h3>
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-[48px] font-bold text-foreground">
                {satisfactionData.overall}
              </span>
              <ThumbsUp className="w-8 h-8 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground">
              Baseado em {satisfactionData.responses} avaliações
            </p>
          </div>
          <div className="space-y-2">
            {satisfactionData.breakdown.map((item) => (
              <div key={item.stars} className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground w-8">
                  {item.stars}★
                </span>
                <div className="flex-1 h-6 bg-secondary rounded-sm overflow-hidden">
                  <div
                    className="h-full bg-primary flex items-center justify-end px-2"
                    style={{ width: `${item.percentage}%` }}
                  >
                    {item.percentage > 10 && (
                      <span className="text-xs text-white font-semibold">
                        {item.percentage.toFixed(1)}%
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-xs text-muted-foreground w-12 text-right">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="bg-info-light border border-info/20 rounded-xl p-5">
        <div className="flex gap-3">
          <AlertTriangle className="w-5 h-5 text-info flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-1">
              Privacidade e Anonimização de Dados
            </h4>
            <p className="text-sm text-foreground-secondary leading-relaxed">
              Todos os dados apresentados são agregados e anonimizados para preservar a privacidade dos colaboradores. Informações individuais de saúde mental nunca são compartilhadas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
