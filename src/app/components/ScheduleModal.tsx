import { useState } from 'react';
import { X, Calendar, Clock, CreditCard } from 'lucide-react';
import { Professional } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { format, addDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { PaymentModal } from './patient/PaymentModal';
import { Button } from './ui/button';

interface ScheduleModalProps {
  professional: Professional | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (date: string, time: string, notes: string, paymentMethod: string) => void;
}

export function ScheduleModal({ professional, isOpen, onClose, onConfirm }: ScheduleModalProps) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');
  const [showPayment, setShowPayment] = useState(false);

  const availableTimes = [
    '08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  const getNextDays = () => {
    const days = [];
    for (let i = 1; i <= 7; i++) {
      const date = addDays(new Date(), i);
      days.push({
        date: format(date, 'yyyy-MM-dd'),
        label: format(date, "EEE, dd/MM", { locale: ptBR })
      });
    }
    return days;
  };

  const handleContinue = () => {
    if (selectedDate && selectedTime) {
      setShowPayment(true);
    }
  };

  const handlePaymentConfirm = (paymentMethod: string) => {
    onConfirm(selectedDate, selectedTime, notes, paymentMethod);
    setShowPayment(false);
    setSelectedDate('');
    setSelectedTime('');
    setNotes('');
  };

  if (!professional) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && !showPayment && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={onClose}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl bg-card rounded-2xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div className="flex items-center gap-4">
                  <img
                    src={professional.photo}
                    alt={professional.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{professional.name}</h3>
                    <p className="text-sm text-muted-foreground">{professional.specialty}</p>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  onClick={onClose}
                  className="p-2 hover:bg-secondary rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="p-6 max-h-[calc(100vh-16rem)] md:max-h-[600px] overflow-y-auto">
                <div className="mb-6">
                  <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
                    <Calendar className="w-4 h-4" />
                    Selecione uma data
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {getNextDays().map((day) => (
                      <Button
                        key={day.date}
                        variant="outline"
                        onClick={() => setSelectedDate(day.date)}
                        className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                          selectedDate === day.date
                            ? 'border-primary bg-primary-lightest text-primary-dark'
                            : 'border-border hover:border-primary/30 text-foreground'
                        }`}
                      >
                        {day.label}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
                    <Clock className="w-4 h-4" />
                    Selecione um horário
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                    {availableTimes.map((time) => (
                      <Button
                        key={time}
                        variant="outline"
                        onClick={() => setSelectedTime(time)}
                        className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                          selectedTime === time
                            ? 'border-primary bg-primary-lightest text-primary-dark'
                            : 'border-border hover:border-primary/30 text-foreground'
                        }`}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Observações (opcional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Descreva brevemente o motivo da consulta..."
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-ring outline-none resize-none"
                    rows={4}
                  />
                </div>

                <div className="bg-background rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Valor da consulta:</span>
                    <span className="text-xl font-bold text-foreground">R$ {professional.price}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 p-6 border-t border-border">
                <Button
                  variant="outline"
                  onClick={onClose}
                  className="flex-1 px-6 py-3 border border-border text-foreground rounded-xl hover:bg-background transition-colors"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleContinue}
                  disabled={!selectedDate || !selectedTime}
                  className="flex-1 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-5 h-5" />
                  Continuar para Pagamento
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <PaymentModal
        isOpen={showPayment}
        onClose={() => setShowPayment(false)}
        onConfirm={handlePaymentConfirm}
        amount={professional?.price || 0}
        professionalName={professional?.name || ''}
      />
    </>
  );
}
