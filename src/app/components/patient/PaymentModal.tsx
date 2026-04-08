import { useState } from 'react';
import { X, CreditCard, Smartphone, FileText, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (method: string) => void;
  amount: number;
  professionalName: string;
}

type PaymentMethod = 'pix' | 'credit' | 'boleto';

export function PaymentModal({ isOpen, onClose, onConfirm, amount, professionalName }: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('pix');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePayment = async () => {
    setProcessing(true);
    // Simular processamento
    await new Promise(resolve => setTimeout(resolve, 2000));
    setProcessing(false);
    setSuccess(true);

    setTimeout(() => {
      const methodNames = {
        pix: 'PIX',
        credit: 'Cartão de Crédito',
        boleto: 'Boleto'
      };
      onConfirm(methodNames[selectedMethod]);
      setSuccess(false);
    }, 1500);
  };

  const formatCardNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    const formatted = numbers.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted.slice(0, 19));
  };

  const formatExpiry = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length >= 2) {
      setCardExpiry(numbers.slice(0, 2) + '/' + numbers.slice(2, 4));
    } else {
      setCardExpiry(numbers);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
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
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg bg-card rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground">Pagamento da Consulta</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {success ? (
              <div className="p-12 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-primary-lightest rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <Check className="w-10 h-10 text-primary" />
                </motion.div>
                <h4 className="text-xl font-semibold text-foreground mb-2">Pagamento Confirmado!</h4>
                <p className="text-muted-foreground">Sua consulta foi agendada com sucesso.</p>
              </div>
            ) : (
              <>
                <div className="p-6 max-h-[calc(100vh-12rem)] md:max-h-[600px] overflow-y-auto">
                  <div className="bg-primary-lightest rounded-xl p-4 mb-6">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-muted-foreground">Consulta com:</span>
                      <span className="font-medium text-foreground">{professionalName}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Valor Total:</span>
                      <span className="text-2xl font-bold text-primary">R$ {amount.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="text-sm font-medium text-foreground-secondary mb-3 block">
                      Método de Pagamento
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      <Button
                        variant="outline"
                        onClick={() => setSelectedMethod('pix')}
                        className={`p-4 h-auto flex-col rounded-xl border-2 transition-all ${
                          selectedMethod === 'pix'
                            ? 'border-primary bg-primary-lightest'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <Smartphone className={`w-6 h-6 mb-2 ${
                          selectedMethod === 'pix' ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                        <span className="text-xs font-medium">PIX</span>
                      </Button>

                      <Button
                        variant="outline"
                        onClick={() => setSelectedMethod('credit')}
                        className={`p-4 h-auto flex-col rounded-xl border-2 transition-all ${
                          selectedMethod === 'credit'
                            ? 'border-primary bg-primary-lightest'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <CreditCard className={`w-6 h-6 mb-2 ${
                          selectedMethod === 'credit' ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                        <span className="text-xs font-medium">Cartão</span>
                      </Button>

                      <Button
                        variant="outline"
                        onClick={() => setSelectedMethod('boleto')}
                        className={`p-4 h-auto flex-col rounded-xl border-2 transition-all ${
                          selectedMethod === 'boleto'
                            ? 'border-primary bg-primary-lightest'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <FileText className={`w-6 h-6 mb-2 ${
                          selectedMethod === 'boleto' ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                        <span className="text-xs font-medium">Boleto</span>
                      </Button>
                    </div>
                  </div>

                  {selectedMethod === 'pix' && (
                    <div className="space-y-4">
                      <div className="bg-background rounded-xl p-6 text-center">
                        <div className="w-48 h-48 bg-card rounded-xl mx-auto mb-4 flex items-center justify-center">
                          <div className="text-xs text-placeholder">QR Code PIX</div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">Escaneie o código ou copie a chave PIX</p>
                        <Button variant="link" className="text-primary font-medium text-sm">
                          Copiar código PIX
                        </Button>
                      </div>
                    </div>
                  )}

                  {selectedMethod === 'credit' && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground-secondary mb-1 block">Número do Cartão</label>
                        <Input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => formatCardNumber(e.target.value)}
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 h-auto"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground-secondary mb-1 block">Nome no Cartão</label>
                        <Input
                          type="text"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value.toUpperCase())}
                          placeholder="NOME COMPLETO"
                          className="w-full px-4 py-3 h-auto"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-foreground-secondary mb-1 block">Validade</label>
                          <Input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => formatExpiry(e.target.value)}
                            placeholder="MM/AA"
                            maxLength={5}
                            className="w-full px-4 py-3 h-auto"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-foreground-secondary mb-1 block">CVV</label>
                          <Input
                            type="text"
                            value={cardCVV}
                            onChange={(e) => setCardCVV(e.target.value.replace(/\D/g, '').slice(0, 3))}
                            placeholder="123"
                            maxLength={3}
                            className="w-full px-4 py-3 h-auto"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedMethod === 'boleto' && (
                    <div className="bg-warning-light border border-warning rounded-xl p-4">
                      <p className="text-sm text-warning-dark mb-2">
                        <strong>Atenção:</strong> O boleto será enviado para seu e-mail.
                      </p>
                      <p className="text-xs text-warning-dark">
                        O pagamento pode levar até 3 dias úteis para ser confirmado. Sua consulta será confirmada após a compensação.
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 p-6 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={onClose}
                    disabled={processing}
                    className="flex-1 px-6 py-3 h-auto rounded-xl"
                  >
                    Cancelar
                  </Button>
                  <Button
                    onClick={handlePayment}
                    disabled={processing}
                    className="flex-1 px-6 py-3 h-auto rounded-xl flex items-center justify-center gap-2"
                  >
                    {processing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processando...
                      </>
                    ) : (
                      'Confirmar Pagamento'
                    )}
                  </Button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
