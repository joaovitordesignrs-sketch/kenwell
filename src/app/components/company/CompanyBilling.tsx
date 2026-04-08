import { useState } from 'react';
import {
  DollarSign,
  Download,
  CreditCard,
  FileText,
  Calendar,
  TrendingUp,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

export function CompanyBilling() {
  const [selectedPeriod, setSelectedPeriod] = useState('current');

  // Mock data
  const currentBill = {
    month: 'Junho 2024',
    status: 'pending' as const,
    dueDate: '2024-07-05',
    totalAmount: 18375.00,
    breakdown: {
      activeEmployees: 245,
      pricePerEmployee: 75.00,
      sessionsIncluded: 1960, // 245 * 8
      sessionsUsed: 342,
      additionalSessions: 0,
      additionalCost: 0,
    }
  };

  const billingHistory = [
    {
      id: 1,
      month: 'Maio 2024',
      amount: 17625.00,
      employees: 235,
      status: 'paid' as const,
      paidDate: '2024-06-03',
      invoiceUrl: '#',
      sessionsUsed: 328
    },
    {
      id: 2,
      month: 'Abril 2024',
      amount: 17250.00,
      employees: 230,
      status: 'paid' as const,
      paidDate: '2024-05-05',
      invoiceUrl: '#',
      sessionsUsed: 315
    },
    {
      id: 3,
      month: 'Março 2024',
      amount: 16875.00,
      employees: 225,
      status: 'paid' as const,
      paidDate: '2024-04-04',
      invoiceUrl: '#',
      sessionsUsed: 298
    },
    {
      id: 4,
      month: 'Fevereiro 2024',
      amount: 16125.00,
      employees: 215,
      status: 'paid' as const,
      paidDate: '2024-03-03',
      invoiceUrl: '#',
      sessionsUsed: 285
    },
    {
      id: 5,
      month: 'Janeiro 2024',
      amount: 15750.00,
      employees: 210,
      status: 'paid' as const,
      paidDate: '2024-02-02',
      invoiceUrl: '#',
      sessionsUsed: 272
    },
    {
      id: 6,
      month: 'Dezembro 2023',
      amount: 15000.00,
      employees: 200,
      status: 'paid' as const,
      paidDate: '2024-01-05',
      invoiceUrl: '#',
      sessionsUsed: 258
    },
    {
      id: 7,
      month: 'Novembro 2023',
      amount: 14625.00,
      employees: 195,
      status: 'paid' as const,
      paidDate: '2023-12-04',
      invoiceUrl: '#',
      sessionsUsed: 245
    },
    {
      id: 8,
      month: 'Outubro 2023',
      amount: 14250.00,
      employees: 190,
      status: 'paid' as const,
      paidDate: '2023-11-03',
      invoiceUrl: '#',
      sessionsUsed: 232
    },
  ];

  const costTrend = [
    { month: 'Jan', amount: 15750.00, employees: 210 },
    { month: 'Fev', amount: 16125.00, employees: 215 },
    { month: 'Mar', amount: 16875.00, employees: 225 },
    { month: 'Abr', amount: 17250.00, employees: 230 },
    { month: 'Mai', amount: 17625.00, employees: 235 },
    { month: 'Jun', amount: 18375.00, employees: 245 },
  ];

  const paymentMethod = {
    type: 'Boleto Bancário',
    details: 'Vencimento dia 5 de cada mês'
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-3xl font-semibold text-foreground leading-[40px] tracking-[-0.022em] mb-2">
            Financeiro
          </h1>
          <p className="text-sm text-muted-foreground leading-[22px] tracking-[-0.011em]">
            Gerencie pagamentos e visualize relatórios financeiros
          </p>
        </div>
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="h-[40px] px-4 bg-card border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring"
        >
          <option value="current">Mês Atual</option>
          <option value="last3">Últimos 3 meses</option>
          <option value="last6">Últimos 6 meses</option>
          <option value="year">Este ano</option>
        </select>
      </div>

      {/* Current Bill Card */}
      <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-8 mb-6 text-white">
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-sm opacity-90 mb-1">Fatura Atual</p>
            <h2 className="text-3xl font-bold mb-2">{currentBill.month}</h2>
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                currentBill.status === 'pending'
                  ? 'bg-warning-light text-[#D97706]'
                  : 'bg-white/20 text-white'
              }`}>
                {currentBill.status === 'pending' ? 'Pendente' : 'Paga'}
              </span>
              <span className="text-sm opacity-80">
                Vencimento: {new Date(currentBill.dueDate).toLocaleDateString('pt-BR')}
              </span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-90 mb-1">Valor Total</p>
            <p className="text-[48px] font-bold leading-none mb-4">
              R$ {currentBill.totalAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
            {currentBill.status === 'pending' && (
              <Button className="h-[44px] px-6 bg-white text-primary rounded-lg text-sm font-semibold hover:bg-white/90 transition-all shadow-lg">
                Realizar Pagamento
              </Button>
            )}
          </div>
        </div>

        {/* Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-sm opacity-80 mb-1">Colaboradores Ativos</p>
            <p className="text-3xl font-bold">{currentBill.breakdown.activeEmployees}</p>
            <p className="text-xs opacity-70">
              R$ {currentBill.breakdown.pricePerEmployee}/colaborador
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-sm opacity-80 mb-1">Sessões Utilizadas</p>
            <p className="text-3xl font-bold">{currentBill.breakdown.sessionsUsed}</p>
            <p className="text-xs opacity-70">
              de {currentBill.breakdown.sessionsIncluded} incluídas no plano
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-sm opacity-80 mb-1">Taxa de Utilização</p>
            <p className="text-3xl font-bold">
              {((currentBill.breakdown.sessionsUsed / currentBill.breakdown.sessionsIncluded) * 100).toFixed(1)}%
            </p>
            <p className="text-xs opacity-70">
              Média ideal: 60-80%
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Cost Trend */}
        <div className="lg:col-span-2 bg-card rounded-2xl p-6 border border-border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">
              Evolução de Custos
            </h3>
            <Button variant="ghost" className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
              <Download className="w-4 h-4" />
              Exportar
            </Button>
          </div>

          <div className="space-y-4">
            {costTrend.map((item) => {
              const maxAmount = Math.max(...costTrend.map(c => c.amount));
              const percentage = (item.amount / maxAmount) * 100;
              return (
                <div key={item.month}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground w-12">
                      {item.month}
                    </span>
                    <div className="flex-1 mx-4">
                      <div className="h-10 bg-secondary rounded-md overflow-hidden relative">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-primary-dark rounded-md flex items-center justify-between px-4"
                          style={{ width: `${percentage}%` }}
                        >
                          <span className="text-xs text-white font-semibold">
                            {item.employees} colaboradores
                          </span>
                          <span className="text-sm text-white font-bold">
                            R$ {item.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Crescimento Médio Mensal</p>
                <p className="text-xl font-bold text-primary">+3.2%</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground mb-1">Total Investido (6 meses)</p>
                <p className="text-xl font-bold text-foreground">
                  R$ {costTrend.reduce((sum, item) => sum + item.amount, 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="space-y-6">
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Forma de Pagamento
            </h3>
            <div className="p-4 bg-background rounded-lg mb-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-info-light rounded-md flex items-center justify-center">
                  <FileText className="w-5 h-5 text-info" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">
                    {paymentMethod.type}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {paymentMethod.details}
                  </p>
                </div>
              </div>
            </div>
            <Button variant="outline" className="w-full h-[40px] border border-border text-foreground-secondary rounded-md text-sm font-medium hover:bg-background transition-all">
              Alterar Forma de Pagamento
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Resumo do Ano
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Investido em 2024</p>
                <p className="text-2xl font-bold text-foreground">
                  R$ {billingHistory.filter(b => b.month.includes('2024')).reduce((sum, b) => sum + b.amount, 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div className="h-px bg-border"/>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Sessões Realizadas em 2024</p>
                <p className="text-2xl font-bold text-primary">
                  {billingHistory.filter(b => b.month.includes('2024')).reduce((sum, b) => sum + b.sessionsUsed, 0).toLocaleString('pt-BR')}
                </p>
              </div>
              <div className="h-px bg-border"/>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Custo Médio por Sessão</p>
                <p className="text-2xl font-bold text-info">
                  R$ {(billingHistory.filter(b => b.month.includes('2024')).reduce((sum, b) => sum + b.amount, 0) / billingHistory.filter(b => b.month.includes('2024')).reduce((sum, b) => sum + b.sessionsUsed, 0)).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Billing History */}
      <div className="bg-card rounded-2xl p-6 border border-border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">
            Histórico de Faturas
          </h3>
          <Button variant="ghost" className="text-sm text-primary font-medium hover:underline">
            Ver todas
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Período
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Colaboradores
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Sessões
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Valor
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Data Pgto
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Nota Fiscal
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {billingHistory.map((bill) => (
                <tr key={bill.id} className="hover:bg-background transition-colors">
                  <td className="px-4 py-4">
                    <p className="text-sm font-medium text-foreground">
                      {bill.month}
                    </p>
                  </td>
                  <td className="px-4 py-4">
                    <p className="text-sm text-muted-foreground">
                      {bill.employees}
                    </p>
                  </td>
                  <td className="px-4 py-4">
                    <p className="text-sm text-primary font-semibold">
                      {bill.sessionsUsed}
                    </p>
                  </td>
                  <td className="px-4 py-4">
                    <p className="text-sm font-semibold text-foreground">
                      R$ {bill.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-xs font-medium bg-primary-lightest text-primary-dark">
                      <CheckCircle className="w-3 h-3" />
                      Pago
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <p className="text-sm text-muted-foreground">
                      {new Date(bill.paidDate).toLocaleDateString('pt-BR')}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <Button variant="ghost" className="text-sm text-primary font-medium hover:underline flex items-center gap-1 ml-auto">
                      <Download className="w-3.5 h-3.5" />
                      Baixar
                    </Button>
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
