import { DollarSign, TrendingUp, Calendar, Download } from 'lucide-react';
import { Button } from '../ui/button';

export function FinancialModule() {
  const stats = [
    { label: 'Receita Mensal', value: 'R$ 12.450', change: '+12%', trend: 'up' },
    { label: 'Consultas Realizadas', value: '42', change: '+8%', trend: 'up' },
    { label: 'Ticket Médio', value: 'R$ 296', change: '+5%', trend: 'up' },
    { label: 'Pendente', value: 'R$ 890', change: '-15%', trend: 'down' },
  ];

  const transactions = [
    { id: 1, patient: 'João Silva', date: '24/02/2026', amount: 'R$ 200', status: 'Pago', method: 'PIX' },
    { id: 2, patient: 'Maria Santos', date: '23/02/2026', amount: 'R$ 180', status: 'Pago', method: 'Cartão' },
    { id: 3, patient: 'Pedro Costa', date: '22/02/2026', amount: 'R$ 200', status: 'Pendente', method: 'PIX' },
    { id: 4, patient: 'Ana Lima', date: '21/02/2026', amount: 'R$ 180', status: 'Pago', method: 'PIX' },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground leading-[40px] tracking-[-0.022em] mb-2">
            Financeiro
          </h1>
          <p className="text-sm text-muted-foreground leading-[22px] tracking-[-0.011em]">
            Acompanhe suas receitas e transações
          </p>
        </div>
        <Button className="h-[48px] px-6 rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-[#10B981]/30 transition-all hover:scale-105 flex items-center gap-2">
          <Download className="w-4 h-4" />
          Exportar Relatório
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-card rounded-2xl border border-border p-6 hover:shadow-xl transition-all duration-300 group hover:scale-105"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                stat.trend === 'up'
                  ? 'bg-primary-lighter'
                  : 'bg-destructive-light'
              }`}>
                <DollarSign className={`w-6 h-6 ${stat.trend === 'up' ? 'text-primary' : 'text-destructive'}`} />
              </div>
              <span className={`flex items-center gap-1 text-xs font-semibold ${
                stat.trend === 'up' ? 'text-primary' : 'text-destructive'
              }`}>
                <TrendingUp className={`w-3.5 h-3.5 ${stat.trend === 'down' ? 'rotate-180' : ''}`} />
                {stat.change}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Period Selector */}
      <div className="flex items-center gap-3 p-5 bg-card rounded-xl border border-border shadow-sm">
        <Calendar className="w-5 h-5 text-primary" />
        <span className="text-sm text-foreground-secondary font-medium">Período:</span>
        <div className="flex gap-2">
          {['Hoje', 'Esta Semana', 'Este Mês', 'Este Ano'].map((period) => (
            <Button
              key={period}
              variant={period === 'Este Mês' ? 'default' : 'outline'}
              className={`h-[40px] px-4 rounded-lg text-sm font-medium transition-all ${
                period === 'Este Mês'
                  ? 'shadow-lg shadow-[#10B981]/25'
                  : 'hover:border-primary/50 hover:scale-105'
              }`}
            >
              {period}
            </Button>
          ))}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-md">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Transações Recentes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-background">
                <th className="px-6 py-4 text-left text-xs font-semibold text-foreground-secondary uppercase tracking-wide">
                  Paciente
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-foreground-secondary uppercase tracking-wide">
                  Data
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-foreground-secondary uppercase tracking-wide">
                  Valor
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-foreground-secondary uppercase tracking-wide">
                  Método
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-foreground-secondary uppercase tracking-wide">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-t border-[#f3f4f6] hover:bg-background transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-medium text-foreground">
                    {transaction.patient}
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {transaction.date}
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-foreground">
                    {transaction.amount}
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {transaction.method}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-3 py-2 rounded-full text-xs font-semibold ${
                        transaction.status === 'Pago'
                          ? 'bg-primary-lighter text-primary'
                          : 'bg-warning-light text-warning-dark'
                      }`}
                    >
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
