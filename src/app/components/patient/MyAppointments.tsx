import { Calendar, Clock, Video, X, CheckCircle } from 'lucide-react';
import { Button } from '../ui/button';

export function MyAppointments() {
  const upcomingAppointments = [
    {
      id: 1,
      professional: {
        name: 'Dra. Ana Silva',
        specialty: 'Psicóloga Clínica',
        photo: 'https://images.unsplash.com/photo-1733685318562-c726472bc1db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200',
      },
      date: '28 de fevereiro de 2026',
      time: '14:00 - 15:00',
      type: 'Online',
      status: 'scheduled',
      notes: 'Primeira consulta - Ansiedade',
    },
    {
      id: 2,
      professional: {
        name: 'Dr. Carlos Mendes',
        specialty: 'Psiquiatra',
        photo: 'https://images.unsplash.com/photo-1771050889377-b68415885c64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200',
      },
      date: '2 de março de 2026',
      time: '10:00 - 11:00',
      type: 'Online',
      status: 'scheduled',
      notes: 'Retorno - Acompanhamento',
    },
  ];

  const pastAppointments = [
    {
      id: 3,
      professional: {
        name: 'Dra. Maria Santos',
        specialty: 'Psicóloga Clínica',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200',
      },
      date: '15 de fevereiro de 2026',
      time: '16:00 - 17:00',
      type: 'Online',
      status: 'completed',
      notes: 'Consulta de acompanhamento',
    },
    {
      id: 4,
      professional: {
        name: 'Dr. Pedro Lima',
        specialty: 'Psiquiatra',
        photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200',
      },
      date: '8 de fevereiro de 2026',
      time: '14:30 - 15:30',
      type: 'Online',
      status: 'completed',
      notes: 'Primeira consulta',
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-foreground leading-[36px] tracking-[-0.022em] mb-2">
          Minhas Consultas
        </h1>
        <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
          Gerencie suas consultas agendadas e histórico
        </p>
      </div>

      {/* Upcoming Appointments */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-foreground leading-[28px] tracking-[-0.022em] mb-4">
          Próximas Consultas
        </h2>

        <div className="space-y-4">
          {upcomingAppointments.map((appointment) => (
            <div
              key={appointment.id}
              className="bg-card rounded-xl border border-border p-5"
            >
              <div className="flex gap-4">
                <img
                  src={appointment.professional.photo}
                  alt={appointment.professional.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-base font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-1">
                        {appointment.professional.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
                        {appointment.professional.specialty}
                      </p>
                    </div>
                    <div className="inline-flex items-center h-[28px] px-3 bg-info-light text-info-dark rounded-full border border-info">
                      <span className="text-xs font-normal leading-[16px]">
                        Agendada
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-foreground-secondary leading-[20px]">
                      <Calendar className="w-4 h-4" />
                      {appointment.date}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground-secondary leading-[20px]">
                      <Clock className="w-4 h-4" />
                      {appointment.time}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground-secondary leading-[20px]">
                      <Video className="w-4 h-4" />
                      {appointment.type}
                    </div>
                  </div>

                  {appointment.notes && (
                    <div className="mb-4 p-3 bg-background rounded-sm">
                      <p className="text-sm text-foreground-secondary leading-[20px] tracking-[-0.011em]">
                        {appointment.notes}
                      </p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <button className="flex-1 h-[40px] px-4 bg-primary text-white rounded-sm text-sm font-medium hover:bg-primary-dark transition-colors">
                      Entrar na Sessão
                    </button>
                    <button className="h-[40px] px-4 bg-card text-foreground-secondary border border-border rounded-sm text-sm font-medium hover:bg-background transition-colors">
                      Reagendar
                    </button>
                    <button className="h-[40px] px-4 bg-card text-destructive border border-border rounded-sm text-sm font-medium hover:bg-destructive-light transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Past Appointments */}
      <div>
        <h2 className="text-xl font-semibold text-foreground leading-[28px] tracking-[-0.022em] mb-4">
          Histórico
        </h2>

        <div className="space-y-4">
          {pastAppointments.map((appointment) => (
            <div
              key={appointment.id}
              className="bg-card rounded-xl border border-border p-5"
            >
              <div className="flex gap-4">
                <img
                  src={appointment.professional.photo}
                  alt={appointment.professional.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-base font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-1">
                        {appointment.professional.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
                        {appointment.professional.specialty}
                      </p>
                    </div>
                    <div className="inline-flex items-center h-[28px] px-3 bg-primary-lighter text-primary rounded-full border border-primary-border">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      <span className="text-xs font-normal leading-[16px]">
                        Concluída
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-foreground-secondary leading-[20px]">
                      <Calendar className="w-4 h-4" />
                      {appointment.date}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground-secondary leading-[20px]">
                      <Clock className="w-4 h-4" />
                      {appointment.time}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="h-[40px] px-4 bg-primary-lightest text-primary rounded-sm text-sm font-medium hover:bg-primary-lighter transition-colors">
                      Agendar Novamente
                    </button>
                    <button className="h-[40px] px-4 bg-card text-foreground-secondary border border-border rounded-sm text-sm font-medium hover:bg-background transition-colors">
                      Ver Detalhes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}