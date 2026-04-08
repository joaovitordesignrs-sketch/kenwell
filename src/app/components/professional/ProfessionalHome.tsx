import { Calendar, DollarSign, Users, TrendingUp, Clock, FileText } from 'lucide-react';
import { User } from '../../types';
import { useState } from 'react';
import { RecordModal } from './RecordModal';
import { Button } from '../ui/button';

interface ProfessionalHomeProps {
  user: User;
}

export function ProfessionalHome({ user }: ProfessionalHomeProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const firstName = user.name.split(' ')[0];

  const stats = [
    {
      label: 'Consultas Hoje',
      value: '8',
      change: '+2',
      icon: Calendar,
      color: 'from-blue-50 to-blue-100',
      iconBg: 'bg-blue-500',
    },
    {
      label: 'Pacientes Ativos',
      value: '45',
      change: '+5',
      icon: Users,
      color: 'from-purple-50 to-purple-100',
      iconBg: 'bg-purple-500',
    },
    {
      label: 'Receita Mensal',
      value: 'R$ 12.400',
      change: '+12%',
      icon: DollarSign,
      color: 'from-green-50 to-green-100',
      iconBg: 'bg-green-500',
    },
    {
      label: 'Taxa de Ocupação',
      value: '85%',
      change: '+5%',
      icon: TrendingUp,
      color: 'from-amber-50 to-amber-100',
      iconBg: 'bg-amber-500',
    },
  ];

  const todayAppointments = [
    {
      id: 1,
      patientName: 'Maria Silva',
      patientPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      time: '09:00',
      type: 'Primeira Consulta',
      status: 'confirmed',
      sessionNumber: 1,
    },
    {
      id: 2,
      patientName: 'João Santos',
      patientPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      time: '10:00',
      type: 'Retorno',
      status: 'confirmed',
      sessionNumber: 5,
    },
    {
      id: 3,
      patientName: 'Ana Costa',
      patientPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      time: '14:00',
      type: 'Retorno',
      status: 'pending',
      sessionNumber: 3,
    },
    {
      id: 4,
      patientName: 'Pedro Lima',
      patientPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      time: '15:00',
      type: 'Primeira Consulta',
      status: 'confirmed',
      sessionNumber: 1,
    },
  ];

  const [selectedAppointment, setSelectedAppointment] = useState<typeof todayAppointments[0] | null>(null);

  const openModal = (appointment: typeof todayAppointments[0]) => {
    setSelectedAppointment(appointment);
  };

  const closeModal = () => {
    setSelectedAppointment(null);
  };

  const handleSaveRecord = (data: any) => {
    console.log('Salvando prontuário:', data);
    closeModal();
  };

  return (
    <div className="space-y-8 animate-slideUp">
      {/* User Welcome Section */}
      <div className="flex items-center gap-6 mb-8">
        <div className="relative group cursor-pointer">
          <img
            src={user.photo}
            alt={user.name}
            className="w-32 h-32 rounded-full object-cover shadow-2xl ring-4 ring-card group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary border-4 border-card rounded-full" />
        </div>
        <div>
          <h1 className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em] mb-1">
            {getGreeting()},
          </h1>
          <h2 className="text-4xl font-semibold text-foreground leading-[44px] tracking-[-0.022em] mb-2">
            {user.name}
          </h2>
          <p className="text-sm text-muted-foreground leading-[22px] tracking-[-0.011em]">
            Aqui está um resumo do seu dia
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-card rounded-2xl border border-border p-6 hover:shadow-xl transition-all duration-300 group hover:scale-105"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${stat.iconBg} rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="flex items-center gap-1 px-3 py-2 bg-primary-lighter text-primary rounded-full text-sm font-semibold">
                  {stat.change}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">
                {stat.label}
              </p>
              <p className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Today's Schedule */}
      <div className="bg-card rounded-2xl border border-border p-6 shadow-md">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-semibold text-foreground leading-[30px] tracking-[-0.022em]">
              Agenda de Hoje
            </h2>
          </div>
          <Button variant="ghost" className="text-sm font-semibold text-primary hover:text-primary-dark">
            Ver Tudo
          </Button>
        </div>

        <div className="space-y-3">
          {todayAppointments.map((appointment) => (
            <div
              key={appointment.id}
              className="flex items-center justify-between p-5 bg-background rounded-lg hover:shadow-lg hover:scale-[1.01] transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="text-center min-w-[60px]">
                  <p className="text-lg font-bold text-primary group-hover:scale-110 transition-transform">
                    {appointment.time}
                  </p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div>
                  <p className="text-sm font-semibold text-foreground leading-[20px] mb-1">
                    {appointment.patientName}
                  </p>
                  <p className="text-sm text-muted-foreground leading-[18px]">
                    {appointment.type}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className={`inline-flex items-center h-[28px] px-3 rounded-full ${
                    appointment.status === 'confirmed'
                      ? 'bg-primary-lighter text-primary'
                      : 'bg-warning-light text-warning-dark'
                  }`}
                >
                  <span className="text-xs font-semibold leading-[16px]">
                    {appointment.status === 'confirmed' ? 'Confirmada' : 'Pendente'}
                  </span>
                </div>
                <Button
                  variant="outline"
                  className="h-[40px] px-4 bg-card text-foreground-secondary border-2 border-border rounded-lg text-sm font-medium hover:border-primary hover:text-primary"
                  onClick={() => openModal(appointment)}
                >
                  <FileText className="w-4 h-4" />
                  Prontuário
                </Button>
                <Button className="h-[40px] px-5 bg-primary text-white rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-[#10B981]/30 hover:scale-110">
                  <Calendar className="w-4 h-4" />
                  Iniciar
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Button variant="ghost" className="bg-card rounded-2xl border border-border p-6 h-auto hover:shadow-2xl hover:scale-105 transition-all duration-300 text-left group flex flex-col items-start">
          <div className="w-12 h-12 bg-info-light rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
            <Calendar className="w-6 h-6 text-info-dark" />
          </div>
          <h3 className="text-lg font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-2 group-hover:text-primary transition-colors">
            Nova Consulta
          </h3>
          <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
            Agendar atendimento
          </p>
        </Button>

        <Button variant="ghost" className="bg-card rounded-2xl border border-border p-6 h-auto hover:shadow-2xl hover:scale-105 transition-all duration-300 text-left group flex flex-col items-start">
          <div className="w-12 h-12 bg-purple-light rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
            <Users className="w-6 h-6 text-purple" />
          </div>
          <h3 className="text-lg font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-2 group-hover:text-primary transition-colors">
            Novo Paciente
          </h3>
          <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
            Cadastrar paciente
          </p>
        </Button>

        <Button variant="ghost" className="bg-card rounded-2xl border border-border p-6 h-auto hover:shadow-2xl hover:scale-105 transition-all duration-300 text-left group flex flex-col items-start">
          <div className="w-12 h-12 bg-primary-lighter rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
            <FileText className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-2 group-hover:text-primary transition-colors">
            Prontuário
          </h3>
          <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
            Acessar registros
          </p>
        </Button>
      </div>

      {/* Record Modal */}
      {selectedAppointment && (
        <RecordModal
          isOpen={true}
          onClose={closeModal}
          patientName={selectedAppointment.patientName}
          patientPhoto={selectedAppointment.patientPhoto}
          sessionNumber={selectedAppointment.sessionNumber}
          date={new Date().toISOString().split('T')[0]}
          time={selectedAppointment.time}
          onSave={handleSaveRecord}
        />
      )}
    </div>
  );
}
