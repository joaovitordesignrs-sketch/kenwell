import { useState } from 'react';
import { Plus, Trash2, Clock, Copy, Calendar, Coffee } from 'lucide-react';
import { Button } from '../ui/button';

interface TimeBlock {
  id: string;
  start: string;
  end: string;
  type: 'work' | 'break'; // work = atendimento, break = intervalo
}

interface DaySchedule {
  day: string;
  enabled: boolean;
  blocks: TimeBlock[];
}

interface ScheduleBuilderProps {
  sessionDuration?: string;
  sessionInterval?: string;
  onSessionDurationChange?: (duration: string) => void;
  onSessionIntervalChange?: (interval: string) => void;
}

const DAYS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
const DURATIONS = [
  { label: '30 min', value: '30' },
  { label: '45 min', value: '45' },
  { label: '50 min', value: '50' },
  { label: '60 min', value: '60' },
  { label: '90 min', value: '90' },
];

const INTERVALS = [
  { label: 'Sem intervalo', value: '0' },
  { label: '5 min', value: '5' },
  { label: '10 min', value: '10' },
  { label: '15 min', value: '15' },
  { label: '30 min', value: '30' },
];

// Gerar opções de horário de 00:00 a 23:30 em intervalos de 30min
const generateTimeOptions = () => {
  const times: string[] = [];
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 30) {
      const hour = h.toString().padStart(2, '0');
      const minute = m.toString().padStart(2, '0');
      times.push(`${hour}:${minute}`);
    }
  }
  return times;
};

const timeOptions = generateTimeOptions();

export function ScheduleBuilder({
  sessionDuration,
  sessionInterval,
  onSessionDurationChange,
  onSessionIntervalChange,
}: ScheduleBuilderProps) {
  const [schedule, setSchedule] = useState<DaySchedule[]>(
    DAYS.map((day, idx) => ({
      day,
      enabled: idx < 5, // Segunda a Sexta habilitadas por padrão
      blocks: idx < 5 ? [{ id: crypto.randomUUID(), start: '09:00', end: '18:00', type: 'work' }] : [],
    }))
  );

  const [selectedDay, setSelectedDay] = useState<string | null>('Segunda');

  const toggleDay = (day: string) => {
    setSchedule((prev) =>
      prev.map((d) => {
        if (d.day === day) {
          const newEnabled = !d.enabled;
          return {
            ...d,
            enabled: newEnabled,
            blocks: newEnabled && d.blocks.length === 0
              ? [{ id: crypto.randomUUID(), start: '09:00', end: '18:00', type: 'work' }]
              : d.blocks,
          };
        }
        return d;
      })
    );
  };

  const addBlock = (day: string) => {
    setSchedule((prev) =>
      prev.map((d) => {
        if (d.day === day) {
          const lastBlock = d.blocks[d.blocks.length - 1];
          const newStart = lastBlock ? lastBlock.end : '09:00';
          const newEnd = lastBlock && lastBlock.end < '18:00' ? '18:00' : '20:00';

          return {
            ...d,
            blocks: [
              ...d.blocks,
              { id: crypto.randomUUID(), start: newStart, end: newEnd, type: 'work' },
            ],
          };
        }
        return d;
      })
    );
  };

  const removeBlock = (day: string, blockId: string) => {
    setSchedule((prev) =>
      prev.map((d) => {
        if (d.day === day) {
          return {
            ...d,
            blocks: d.blocks.filter((b) => b.id !== blockId),
          };
        }
        return d;
      })
    );
  };

  const updateBlock = (day: string, blockId: string, field: 'start' | 'end' | 'type', value: string) => {
    setSchedule((prev) =>
      prev.map((d) => {
        if (d.day === day) {
          return {
            ...d,
            blocks: d.blocks.map((b) =>
              b.id === blockId ? { ...b, [field]: value } : b
            ),
          };
        }
        return d;
      })
    );
  };

  const copySchedule = (fromDay: string, toDay: string) => {
    setSchedule((prev) =>
      prev.map((d) => {
        if (d.day === toDay) {
          const sourceDaySchedule = prev.find((sd) => sd.day === fromDay);
          if (sourceDaySchedule) {
            return {
              ...d,
              enabled: true,
              blocks: sourceDaySchedule.blocks.map((b) => ({
                ...b,
                id: crypto.randomUUID(),
              })),
            };
          }
        }
        return d;
      })
    );
  };

  const calculateTotalSlots = () => {
    const duration = parseInt(sessionDuration || '0');
    const interval = parseInt(sessionInterval || '0');
    const slotTime = duration + interval;

    let totalSlots = 0;

    schedule.forEach((daySchedule) => {
      if (daySchedule.enabled) {
        daySchedule.blocks.forEach((block) => {
          // Apenas contar blocos de atendimento (type === 'work')
          if (block.type === 'work') {
            const [startH, startM] = block.start.split(':').map(Number);
            const [endH, endM] = block.end.split(':').map(Number);
            const startMinutes = startH * 60 + startM;
            const endMinutes = endH * 60 + endM;
            const totalMinutes = endMinutes - startMinutes;

            if (totalMinutes > 0 && slotTime > 0) {
              totalSlots += Math.floor(totalMinutes / slotTime);
            }
          }
        });
      }
    });

    return totalSlots;
  };

  const enabledDays = schedule.filter((d) => d.enabled);
  const currentDaySchedule = schedule.find((d) => d.day === selectedDay);

  return (
    <div className="space-y-6">
      {/* Configurações Globais */}
      <div className="bg-background border-2 border-border rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          Configurações de Sessão
        </h3>

        {/* Duração da Sessão */}
        <div>
          <label className="block text-xs font-semibold text-[#374151] mb-2">
            Duração da sessão <span className="text-destructive">*</span>
          </label>
          <div className="flex gap-2 flex-wrap">
            {DURATIONS.map((d) => (
              <Button
                key={d.value}
                variant="ghost"
                onClick={() => onSessionDurationChange && onSessionDurationChange(d.value)}
                className={`h-[36px] px-4 rounded-md text-sm font-medium transition-all ${
                  sessionDuration === d.value
                    ? 'bg-primary text-white shadow-md shadow-primary/25 scale-105'
                    : 'bg-card text-foreground-secondary border-2 border-border hover:border-primary/50'
                }`}
              >
                {d.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Intervalo entre Sessões */}
        <div>
          <label className="block text-xs font-semibold text-[#374151] mb-2">
            Intervalo entre sessões
          </label>
          <div className="flex gap-2 flex-wrap">
            {INTERVALS.map((int) => (
              <Button
                key={int.value}
                variant="ghost"
                onClick={() => onSessionIntervalChange && onSessionIntervalChange(int.value)}
                className={`h-[36px] px-4 rounded-md text-sm font-medium transition-all ${
                  sessionInterval === int.value
                    ? 'bg-primary text-white shadow-md shadow-primary/25'
                    : 'bg-card text-foreground-secondary border-2 border-border hover:border-primary/50'
                }`}
              >
                {int.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Seleção de Dias */}
      <div>
        <label className="block text-sm font-semibold text-[#374151] mb-2.5">
          Dias de atendimento <span className="text-destructive">*</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {schedule.map((daySchedule) => (
            <Button
              key={daySchedule.day}
              variant="ghost"
              onClick={() => toggleDay(daySchedule.day)}
              className={`h-[40px] px-4 rounded-lg text-sm font-medium transition-all ${
                daySchedule.enabled
                  ? 'bg-primary text-white shadow-md shadow-primary/25 scale-105'
                  : 'bg-secondary text-foreground-secondary border-2 border-border hover:border-primary/50'
              }`}
            >
              {daySchedule.day.slice(0, 3)}
            </Button>
          ))}
        </div>
        <p className="text-[11px] text-muted-foreground mt-2">
          {enabledDays.length} {enabledDays.length === 1 ? 'dia selecionado' : 'dias selecionados'}
        </p>
      </div>

      {/* Configuração de Horários por Dia */}
      {enabledDays.length > 0 && (
        <div className="bg-card border-2 border-border rounded-xl overflow-hidden">
          {/* Abas dos dias */}
          <div className="flex overflow-x-auto border-b-2 border-secondary bg-background">
            {enabledDays.map((daySchedule) => (
              <Button
                key={daySchedule.day}
                variant="ghost"
                onClick={() => setSelectedDay(daySchedule.day)}
                className={`px-5 py-3 text-sm font-semibold whitespace-nowrap transition-all border-b-2 rounded-none ${
                  selectedDay === daySchedule.day
                    ? 'text-primary border-primary bg-card'
                    : 'text-muted-foreground border-transparent hover:text-primary'
                }`}
              >
                {daySchedule.day}
              </Button>
            ))}
          </div>

          {/* Conteúdo do dia selecionado */}
          <div className="p-5">
            {currentDaySchedule && currentDaySchedule.enabled && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-foreground">
                    Blocos de horário - {selectedDay}
                  </h4>
                  {enabledDays.length > 1 && (
                    <div className="relative group">
                      <Button variant="ghost" className="h-[32px] px-3 text-xs font-medium text-primary bg-primary-lightest hover:bg-primary hover:text-white rounded-sm transition-all flex items-center gap-1.5">
                        <Copy className="w-3.5 h-3.5" />
                        Copiar para...
                      </Button>
                      <div className="absolute right-0 top-full mt-1 bg-card border-2 border-border rounded-lg shadow-xl py-1 min-w-[140px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                        {enabledDays
                          .filter((d) => d.day !== selectedDay)
                          .map((d) => (
                            <Button
                              key={d.day}
                              variant="ghost"
                              onClick={() => selectedDay && copySchedule(selectedDay, d.day)}
                              className="w-full px-4 py-2 text-xs text-foreground-secondary hover:bg-background hover:text-primary text-left transition-colors rounded-none justify-start"
                            >
                              {d.day}
                            </Button>
                          ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Blocos de horário */}
                <div className="space-y-3">
                  {currentDaySchedule.blocks.map((block, index) => (
                    <div
                      key={block.id}
                      className={`flex items-center gap-3 p-4 border-2 rounded-lg transition-all ${
                        block.type === 'work'
                          ? 'bg-background border-border hover:border-primary/30'
                          : 'bg-[#FFF7ED] border-[#FDBA74] hover:border-[#F97316]/30'
                      }`}
                    >
                      <div className={`flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-md ${
                        block.type === 'work'
                          ? 'text-primary bg-primary-lightest'
                          : 'text-[#EA580C] bg-[#FED7AA]'
                      }`}>
                        #{index + 1}
                      </div>

                      {/* Tipo de Bloco Toggle */}
                      <div className="flex flex-col gap-1">
                        <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">
                          Tipo
                        </p>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            onClick={() => updateBlock(selectedDay, block.id, 'type', 'work')}
                            className={`h-[36px] px-3 rounded-sm text-[11px] font-medium transition-all flex items-center gap-1.5 ${
                              block.type === 'work'
                                ? 'bg-primary text-white shadow-sm'
                                : 'bg-card text-muted-foreground border-2 border-border hover:border-primary/50'
                            }`}
                          >
                            <Clock className="w-3 h-3" />
                            Atendimento
                          </Button>
                          <Button
                            variant="ghost"
                            onClick={() => updateBlock(selectedDay, block.id, 'type', 'break')}
                            className={`h-[36px] px-3 rounded-sm text-[11px] font-medium transition-all flex items-center gap-1.5 ${
                              block.type === 'break'
                                ? 'bg-[#F97316] text-white shadow-sm'
                                : 'bg-card text-muted-foreground border-2 border-border hover:border-[#F97316]/50'
                            }`}
                          >
                            <Coffee className="w-3 h-3" />
                            Intervalo
                          </Button>
                        </div>
                      </div>

                      <div className="flex-1 flex items-center gap-3">
                        <div className="flex-1">
                          <p className="text-[10px] text-muted-foreground mb-1 font-medium uppercase tracking-wide">
                            Início
                          </p>
                          <select
                            value={block.start}
                            onChange={(e) =>
                              updateBlock(selectedDay, block.id, 'start', e.target.value)
                            }
                            className="w-full h-[36px] px-3 bg-card border-2 border-border rounded-sm text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                          >
                            {timeOptions.map((time) => (
                              <option key={time} value={time}>
                                {time}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="text-placeholder font-semibold pt-4">→</div>

                        <div className="flex-1">
                          <p className="text-[10px] text-muted-foreground mb-1 font-medium uppercase tracking-wide">
                            Término
                          </p>
                          <select
                            value={block.end}
                            onChange={(e) =>
                              updateBlock(selectedDay, block.id, 'end', e.target.value)
                            }
                            className="w-full h-[36px] px-3 bg-card border-2 border-border rounded-sm text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                          >
                            {timeOptions.map((time) => (
                              <option key={time} value={time}>
                                {time}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {currentDaySchedule.blocks.length > 1 && (
                        <Button
                          variant="ghost"
                          onClick={() => removeBlock(selectedDay, block.id)}
                          className="h-[36px] w-[36px] flex items-center justify-center text-destructive hover:bg-destructive-light rounded-sm transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}

                  <Button
                    variant="ghost"
                    onClick={() => selectedDay && addBlock(selectedDay)}
                    className="w-full h-[44px] border-2 border-dashed border-border rounded-lg text-sm font-medium text-primary hover:border-primary hover:bg-primary-lightest transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Adicionar bloco de horário
                  </Button>
                </div>

                {/* Preview dos slots */}
                <div className="p-4 bg-primary-lightest border-2 border-[#A7F3D0] rounded-lg">
                  <p className="text-xs text-[#065F46] leading-relaxed">
                    📅 Com {currentDaySchedule.blocks.filter(b => b.type === 'work').length}{' '}
                    {currentDaySchedule.blocks.filter(b => b.type === 'work').length === 1 ? 'bloco de atendimento' : 'blocos de atendimento'} e{' '}
                    {currentDaySchedule.blocks.filter(b => b.type === 'break').length}{' '}
                    {currentDaySchedule.blocks.filter(b => b.type === 'break').length === 1 ? 'intervalo' : 'intervalos'} para{' '}
                    <strong>{selectedDay}</strong>, você terá aproximadamente{' '}
                    <strong>
                      {currentDaySchedule.blocks.reduce((total, block) => {
                        if (block.type === 'work') {
                          const [startH, startM] = block.start.split(':').map(Number);
                          const [endH, endM] = block.end.split(':').map(Number);
                          const startMinutes = startH * 60 + startM;
                          const endMinutes = endH * 60 + endM;
                          const totalMinutes = endMinutes - startMinutes;
                          const slotTime = parseInt(sessionDuration || '0') + parseInt(sessionInterval || '0');
                          return total + (slotTime > 0 ? Math.floor(totalMinutes / slotTime) : 0);
                        }
                        return total;
                      }, 0)}
                    </strong>{' '}
                    slots de atendimento disponíveis.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Resumo Total */}
      <div className="p-5 bg-gradient-to-br from-primary-lightest to-[#D1FAE5] border-2 border-primary/30 rounded-xl">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-primary rounded-[14px] flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/25">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-foreground mb-1">
              Grade de Atendimento Configurada
            </h4>
            <div className="space-y-1.5 text-sm text-[#065F46]">
              <p>
                • <strong>{enabledDays.length}</strong>{' '}
                {enabledDays.length === 1 ? 'dia' : 'dias'} de atendimento por semana
              </p>
              <p>
                • <strong>{calculateTotalSlots()}</strong> slots semanais disponíveis
              </p>
              <p>
                • Sessões de <strong>{sessionDuration} minutos</strong> com{' '}
                <strong>{sessionInterval} minutos</strong> de intervalo
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
