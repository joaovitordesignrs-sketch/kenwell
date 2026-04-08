import { Calendar, Users, DollarSign, Clock, TrendingUp, CheckCircle } from 'lucide-react';
import { Appointment, Transaction } from '../../types';
import { format, startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Button } from '../ui/button';

interface DashboardProps {
  appointments: Appointment[];
  transactions: Transaction[];
  totalClients: number;
}

export function Dashboard({ appointments, transactions, totalClients }: DashboardProps) {
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);

  const thisMonthAppointments = appointments.filter(apt => {
    const aptDate = parseISO(apt.date);
    return isWithinInterval(aptDate, { start: monthStart, end: monthEnd });
  });

  const completedThisMonth = thisMonthAppointments.filter(apt => apt.status === 'completed').length;
  const scheduledThisMonth = thisMonthAppointments.filter(apt => apt.status === 'scheduled').length;

  const monthlyRevenue = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const weeklyData = [
    { day: 'Seg', sessions: 5, revenue: 900 },
    { day: 'Ter', sessions: 4, revenue: 720 },
    { day: 'Qua', sessions: 6, revenue: 1080 },
    { day: 'Qui', sessions: 5, revenue: 900 },
    { day: 'Sex', sessions: 7, revenue: 1260 },
    { day: 'Sáb', sessions: 3, revenue: 540 }
  ];

  const stats = [
    {
      label: 'Sessões Agendadas',
      value: scheduledThisMonth,
      icon: Calendar,
      color: 'indigo',
      trend: '+12%'
    },
    {
      label: 'Sessões Concluídas',
      value: completedThisMonth,
      icon: CheckCircle,
      color: 'green',
      trend: '+8%'
    },
    {
      label: 'Total de Clientes',
      value: totalClients,
      icon: Users,
      color: 'purple',
      trend: '+3'
    },
    {
      label: 'Receita do Mês',
      value: `R$ ${monthlyRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'emerald',
      trend: '+18%'
    }
  ];

  const colorMap = {
    indigo: 'bg-indigo-100 text-indigo-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
    emerald: 'bg-emerald-100 text-emerald-600'
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Dashboard</h2>
        <p className="text-muted-foreground">Visão geral da sua prática clínica</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl shadow-sm border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${colorMap[stat.color as keyof typeof colorMap]} flex items-center justify-center`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-sm font-medium text-green-600">{stat.trend}</span>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl shadow-sm border border-border p-6">
          <h3 className="font-semibold text-foreground mb-4">Sessões por Dia</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Bar dataKey="sessions" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl shadow-sm border border-border p-6">
          <h3 className="font-semibold text-foreground mb-4">Receita Semanal</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
                formatter={(value) => [`R$ ${value}`, 'Receita']}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#10B981"
                strokeWidth={3}
                dot={{ fill: '#10B981', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card rounded-xl shadow-sm border border-border p-6">
        <h3 className="font-semibold text-foreground mb-4">Próximas Sessões Hoje</h3>
        <div className="space-y-3">
          {appointments.filter(apt => apt.status === 'scheduled').slice(0, 3).map((apt) => {
            const aptDateTime = parseISO(`${apt.date}T${apt.time}`);
            return (
              <div key={apt.id} className="flex items-center gap-4 p-4 bg-secondary rounded-lg">
                <img
                  src={mockPatientPhoto}
                  alt={apt.patientName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-grow">
                  <p className="font-medium text-foreground">{apt.patientName}</p>
                  <p className="text-sm text-muted-foreground">{apt.type === 'couple' ? 'Terapia de Casal' : 'Sessão Individual'}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">{apt.time}</p>
                  <p className="text-sm text-muted-foreground">{apt.duration} min</p>
                </div>
                <Button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark">
                  Iniciar
                </Button>
              </div>
            );
          })}
          {appointments.filter(apt => apt.status === 'scheduled').length === 0 && (
            <p className="text-center text-muted-foreground py-8">Nenhuma sessão agendada para hoje</p>
          )}
        </div>
      </div>
    </div>
  );
}

const mockPatientPhoto = 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200';
