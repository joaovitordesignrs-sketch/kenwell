import { X, Mail, Chrome } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface QuickAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuth: (method: 'google' | 'email') => void;
}

export function QuickAuthModal({ isOpen, onClose, onAuth }: QuickAuthModalProps) {
  const [email, setEmail] = useState('');
  const [showEmailForm, setShowEmailForm] = useState(false);

  const handleGoogleAuth = () => {
    onAuth('google');
  };

  const handleEmailAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      onAuth('email');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-card rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
            >
              {/* Header */}
              <div className="relative bg-gradient-to-br from-primary to-primary-dark px-6 py-8 text-white">
                <Button
                  variant="ghost"
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </Button>

                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Quase lá!</h2>
                  <p className="text-primary-foreground">
                    Para confirmar sua consulta, precisamos criar sua conta
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {!showEmailForm ? (
                  <div className="space-y-4">
                    {/* Google Login */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleGoogleAuth}
                      className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-card border-2 border-border rounded-xl hover:border-border hover:bg-background transition-all font-medium text-foreground shadow-sm"
                    >
                      <Chrome className="w-5 h-5 text-red-500" />
                      Continuar com Google
                    </motion.button>

                    {/* Divider */}
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-border" />
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-4 bg-card text-muted-foreground">ou</span>
                      </div>
                    </div>

                    {/* Email Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setShowEmailForm(true)}
                      className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all font-medium shadow-sm"
                    >
                      <Mail className="w-5 h-5" />
                      Continuar com E-mail
                    </motion.button>

                    {/* Terms */}
                    <p className="text-xs text-muted-foreground text-center mt-6">
                      Ao continuar, você concorda com nossos{' '}
                      <Button variant="link" className="text-primary hover:underline p-0 h-auto text-xs">
                        Termos de Uso
                      </Button>{' '}
                      e{' '}
                      <Button variant="link" className="text-primary hover:underline p-0 h-auto text-xs">
                        Política de Privacidade
                      </Button>
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleEmailAuth} className="space-y-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        E-mail
                      </label>
                      <Input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="seu@email.com"
                        className="w-full px-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-ring focus:border-ring outline-none"
                        required
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all font-medium"
                    >
                      Continuar
                    </motion.button>

                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setShowEmailForm(false)}
                      className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Voltar
                    </Button>
                  </form>
                )}
              </div>

              {/* Benefits Footer */}
              <div className="bg-background px-6 py-4 border-t border-border">
                <p className="text-sm text-muted-foreground text-center">
                  🔒 Seus dados estão seguros • ✓ Processo rápido e simples
                </p>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
