import { Calendar, Clock, FileText } from 'lucide-react';
import { Appointment } from '../types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface AppointmentCardProps {
  appointment: Appointment;
}

export function AppointmentCard({ appointment }: AppointmentCardProps) {
  const statusColors = {
    scheduled: 'bg-info-light text-info-dark border-info',
    completed: 'bg-primary-lighter text-primary-dark border-primary-border',
    cancelled: 'bg-destructive-light text-destructive-dark border-destructive-light'
  };

  const statusLabels = {
    scheduled: 'Agendada',
    completed: 'Concluída',
    cancelled: 'Cancelada'
  };

  const appointmentDate = new Date(appointment.date + 'T' + appointment.time);

  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <img
          src={appointment.professionalPhoto}
          alt={appointment.professionalName}
          className="w-16 h-16 rounded-full object-cover flex-shrink-0"
        />

        <div className="flex-grow">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h4 className="font-semibold text-foreground">{appointment.professionalName}</h4>
              <span className={`inline-block mt-1 px-2 py-1 text-xs rounded-full border ${statusColors[appointment.status]}`}>
                {statusLabels[appointment.status]}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{format(appointmentDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</span>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{appointment.time}</span>
            </div>

            {appointment.notes && (
              <div className="flex items-start gap-2 mt-3">
                <FileText className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-foreground">{appointment.notes}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
