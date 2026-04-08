import { useState } from 'react';
import { Calendar, Clock, ChevronLeft, ChevronRight, Video, Phone, MapPin, User, Filter, CheckCircle, XCircle, AlertCircle, FileText } from 'lucide-react';
import { Button } from '../ui/button';
import { RecordModal } from './RecordModal';

interface Appointment {
  id: number;
  patientName: string;
  patientPhoto: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  type: 'online' | 'presential';
  notes?: string;
  sessionNumber?: number;
}

export function AgendaManagement() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [filterStatus, setFilterStatus] = useState<'all' | 'confirmed' | 'pending' | 'completed' | 'cancelled'>('all');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  // Mock appointments data
  const appointments: Appointment[] = [
    {
      id: 1,
      patientName: 'Maria Silva',
      patientPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100',
      date: new Date().toISOString().split('T')[0],
      time: '09:00',
      status: 'confirmed',
      type: 'online',
      notes: 'Primeira consulta - Ansiedade',
      sessionNumber: 1,
    },
    {
      id: 2,
      patientName: 'João Santos',
      patientPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100',
      date: new Date().toISOString().split('T')[0],
      time: '10:30',
      status: 'confirmed',
      type: 'online',
      sessionNumber: 3,
    },
    {
      id: 3,
      patientName: 'Ana Costa',
      patientPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100',
      date: new Date().toISOString().split('T')[0],
      time: '14:00',
      status: 'pending',
      type: 'presential',
      sessionNumber: 2,
    },
    {
      id: 4,
      patientName: 'Pedro Lima',
      patientPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100',
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      time: '09:00',
      status: 'confirmed',
      type: 'online',
      sessionNumber: 1,
    },
    {
      id: 5,
      patientName: 'Carla Mendes',
      patientPhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100',
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      time: '15:00',
      status: 'confirmed',
      type: 'online',
      sessionNumber: 4,
    },
  ];

  // Calendar helpers
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);

  const monthName = currentDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const selectDate = (day: number) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(newDate);
  };

  const isSelectedDate = (day: number) => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === currentDate.getMonth() &&
      selectedDate.getFullYear() === currentDate.getFullYear()
    );
  };

  const hasAppointments = (day: number) => {
    const dateStr = new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toISOString().split('T')[0];
    return appointments.some(apt => apt.date === dateStr);
  };

  // Filter appointments
  const selectedDateStr = selectedDate?.toISOString().split('T')[0];
  const filteredAppointments = appointments.filter(apt => {
    const matchesDate = apt.date === selectedDateStr;
    const matchesStatus = filterStatus === 'all' || apt.status === filterStatus;
    return matchesDate && matchesStatus;
  });

  // Stats
  const todayAppointments = appointments.filter(apt => apt.date === new Date().toISOString().split('T')[0]);
  const confirmedCount = todayAppointments.filter(apt => apt.status === 'confirmed').length;
  const pendingCount = todayAppointments.filter(apt => apt.status === 'pending').length;

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'confirmed':
        return { icon: CheckCircle, color: 'text-primary', bg: 'bg-primary-lightest', label: 'Confirmada' };
      case 'pending':
        return { icon: AlertCircle, color: 'text-warning', bg: 'bg-warning-light', label: 'Pendente' };
      case 'completed':
        return { icon: CheckCircle, color: 'text-indigo', bg: 'bg-indigo-light', label: 'Concluída' };
      case 'cancelled':
        return { icon: XCircle, color: 'text-destructive', bg: 'bg-destructive-light', label: 'Cancelada' };
      default:
        return { icon: Clock, color: 'text-muted-foreground', bg: 'bg-secondary', label: 'Status' };
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground leading-[36px] tracking-[-0.022em] mb-2">
          Gestão de Agenda
        </h1>
        <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
          Visualize e gerencie seus horários e consultas agendadas
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-all">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-primary-lightest rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{todayAppointments.length}</p>
              <p className="text-sm text-muted-foreground">Consultas Hoje</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-all">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-primary-lightest rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{confirmedCount}</p>
              <p className="text-sm text-muted-foreground">Confirmadas</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-all">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-warning-light rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{pendingCount}</p>
              <p className="text-sm text-muted-foreground">Pendentes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <div className="bg-card rounded-2xl border border-border p-6 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground capitalize">
                {monthName}
              </h2>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  onClick={previousMonth}
                  className="w-8 h-8 flex items-center justify-center rounded-sm hover:bg-[#f3f4f6] text-muted-foreground hover:text-primary transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  onClick={nextMonth}
                  className="w-8 h-8 flex items-center justify-center rounded-sm hover:bg-[#f3f4f6] text-muted-foreground hover:text-primary transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="space-y-2">
              {/* Days of week */}
              <div className="grid grid-cols-7 gap-2 mb-3">
                {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((day) => (
                  <div key={day} className="text-center text-[11px] font-semibold text-muted-foreground uppercase">
                    {day}
                  </div>
                ))}
              </div>

              {/* Days */}
              <div className="grid grid-cols-7 gap-2">
                {/* Empty cells for days before month starts */}
                {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                  <div key={`empty-${index}`} />
                ))}

                {/* Days of month */}
                {Array.from({ length: daysInMonth }).map((_, index) => {
                  const day = index + 1;
                  const isSelected = isSelectedDate(day);
                  const hasApts = hasAppointments(day);

                  return (
                    <Button
                      key={day}
                      variant="ghost"
                      onClick={() => selectDate(day)}
                      className={`relative h-10 flex items-center justify-center rounded-md text-sm font-medium transition-all ${
                        isSelected
                          ? 'bg-primary text-white shadow-lg scale-110'
                          : hasApts
                          ? 'bg-primary-lightest text-primary hover:bg-primary hover:text-white'
                          : 'text-foreground-secondary hover:bg-[#f3f4f6]'
                      }`}
                    >
                      {day}
                      {hasApts && !isSelected && (
                        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                      )}
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 mt-6 pt-6 border-t border-border">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded-full" />
                <span className="text-xs text-muted-foreground">Dia Selecionado</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary-lightest border-2 border-primary rounded-full" />
                <span className="text-xs text-muted-foreground">Com Consultas</span>
              </div>
            </div>
          </div>
        </div>

        {/* Appointments List */}
        <div className="lg:col-span-3">
          <div className="bg-card rounded-2xl border border-border shadow-lg overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">
                  Consultas do Dia
                </h2>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-muted-foreground" />
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as any)}
                    className="h-[36px] px-3 bg-card border-2 border-border rounded-sm text-sm text-foreground-secondary focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                  >
                    <option value="all">Todas</option>
                    <option value="confirmed">Confirmadas</option>
                    <option value="pending">Pendentes</option>
                    <option value="completed">Concluídas</option>
                    <option value="cancelled">Canceladas</option>
                  </select>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">
                {selectedDate?.toLocaleDateString('pt-BR', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </p>
            </div>

            {/* Appointments */}
            <div className="p-6 space-y-4 max-h-[600px] overflow-y-auto">
              {filteredAppointments.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="w-12 h-12 text-border mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground font-medium mb-1">
                    Nenhuma consulta encontrada
                  </p>
                  <p className="text-sm text-placeholder">
                    Não há consultas agendadas para este dia
                  </p>
                </div>
              ) : (
                filteredAppointments.map((appointment) => {
                  const statusConfig = getStatusConfig(appointment.status);
                  const StatusIcon = statusConfig.icon;

                  return (
                    <div
                      key={appointment.id}
                      className="p-5 border-2 border-border rounded-xl hover:shadow-lg transition-all group"
                    >
                      <div className="flex items-start gap-4">
                        {/* Patient Photo */}
                        <img
                          src={appointment.patientPhoto}
                          alt={appointment.patientName}
                          className="w-12 h-12 rounded-full object-cover shadow-md ring-2 ring-[#f3f4f6] group-hover:ring-primary/20 transition-all"
                        />

                        <div className="flex-1">
                          {/* Header */}
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="text-sm font-semibold text-foreground mb-1">
                                {appointment.patientName}
                              </h3>
                              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1.5">
                                  <Clock className="w-3.5 h-3.5" />
                                  {appointment.time}
                                </div>
                                <div className="flex items-center gap-1.5">
                                  {appointment.type === 'online' ? (
                                    <>
                                      <Video className="w-3.5 h-3.5" />
                                      Online
                                    </>
                                  ) : (
                                    <>
                                      <MapPin className="w-3.5 h-3.5" />
                                      Presencial
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Status Badge */}
                            <div className={`flex items-center gap-1.5 px-3 py-1.5 ${statusConfig.bg} rounded-full`}>
                              <StatusIcon className={`w-3.5 h-3.5 ${statusConfig.color}`} />
                              <span className={`text-xs font-semibold ${statusConfig.color}`}>
                                {statusConfig.label}
                              </span>
                            </div>
                          </div>

                          {/* Notes */}
                          {appointment.notes && (
                            <p className="text-sm text-muted-foreground bg-background p-3 rounded-sm mb-3">
                              {appointment.notes}
                            </p>
                          )}

                          {/* Actions */}
                          <div className="flex items-center gap-2">
                            {appointment.status === 'confirmed' && (
                              <>
                                <Button
                                  variant="outline"
                                  onClick={() => setSelectedAppointment(appointment)}
                                  className="h-[36px] px-4 bg-card text-foreground-secondary border border-border rounded-sm text-sm font-medium hover:bg-background transition-all flex items-center gap-2"
                                >
                                  <FileText className="w-3.5 h-3.5" />
                                  Prontuário
                                </Button>
                                <Button className="flex-1 h-[36px] px-4 bg-primary text-white rounded-sm text-sm font-medium hover:bg-primary-dark transition-all flex items-center justify-center gap-2">
                                  <Video className="w-3.5 h-3.5" />
                                  Iniciar Consulta
                                </Button>
                                <Button
                                  variant="outline"
                                  className="h-[36px] px-4 bg-card text-foreground-secondary border border-border rounded-sm text-sm font-medium hover:bg-background transition-all"
                                >
                                  Reagendar
                                </Button>
                              </>
                            )}
                            {appointment.status === 'pending' && (
                              <>
                                <Button className="flex-1 h-[36px] px-4 bg-primary text-white rounded-sm text-sm font-medium hover:bg-primary-dark transition-all">
                                  Confirmar
                                </Button>
                                <Button
                                  variant="outline"
                                  className="h-[36px] px-4 bg-card text-destructive border border-destructive-light rounded-sm text-sm font-medium hover:bg-destructive-light transition-all"
                                >
                                  Recusar
                                </Button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Record Modal */}
      {selectedAppointment && (
        <RecordModal
          isOpen={true}
          onClose={() => setSelectedAppointment(null)}
          patientName={selectedAppointment.patientName}
          patientPhoto={selectedAppointment.patientPhoto}
          sessionNumber={selectedAppointment.sessionNumber || 1}
          date={selectedAppointment.date}
          time={selectedAppointment.time}
          onSave={(data) => {
            console.log('Salvando prontuário:', data);
            setSelectedAppointment(null);
          }}
        />
      )}
    </div>
  );
}
