import { useState } from 'react';
import { Mail, Lock, User, Phone, CreditCard, Calendar, UserCircle, Briefcase, Building2, ArrowRight, ArrowLeft } from 'lucide-react';
import { KenwellLogo } from '../shared/KenwellLogo';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface SignUpProps {
  onSignUpSuccess: (userData: { name: string; email: string; role: 'patient' | 'professional' | 'company' }) => void;
  onBackToLogin: () => void;
}

export function SignUp({ onSignUpSuccess, onBackToLogin }: SignUpProps) {
  const [step, setStep] = useState(1); // 1: escolha role, 2: formulário
  const [role, setRole] = useState<'patient' | 'professional' | 'company'>('patient');

  // Form data
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [cpf, setCpf] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [crp, setCrp] = useState('');

  const [loading, setLoading] = useState(false);

  const isFormValid = () => {
    // Showcase mode - always allow proceeding
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid()) return;

    setLoading(true);
    // Simular chamada de API
    setTimeout(() => {
      setLoading(false);
      onSignUpSuccess({ name: fullName, email, role });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-lightest via-primary-lightest to-background flex items-center justify-center p-4">
      <div className="w-full max-w-[480px]">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block mb-4">
            <KenwellLogo size="lg" />
          </div>
          <h1 className="text-3xl font-semibold text-foreground mb-2">
            Criar Conta
          </h1>
          <p className="text-sm text-muted-foreground">
            Comece sua jornada de bem-estar mental
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-card rounded-3xl shadow-2xl overflow-hidden border border-border">
          {/* Step 1: Escolha do Tipo de Conta */}
          {step === 1 && (
            <div className="p-8 animate-fadeIn">
              <h2 className="text-xl font-semibold text-foreground mb-2 text-center">
                Como você quer usar a Kenwell?
              </h2>
              <p className="text-sm text-muted-foreground mb-6 text-center">
                Escolha o tipo de conta que melhor se adequa a você
              </p>

              <div className="space-y-3 mb-6">
                {/* Paciente */}
                <button
                  onClick={() => setRole('patient')}
                  className={`w-full p-5 rounded-xl text-left transition-all border-2 ${
                    role === 'patient'
                      ? 'bg-primary-lightest border-primary shadow-lg shadow-primary/10'
                      : 'bg-card border-border hover:border-primary/30 hover:bg-background'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      role === 'patient' ? 'bg-primary shadow-md shadow-primary/25' : 'bg-secondary'
                    }`}>
                      <UserCircle className={`w-6 h-6 ${role === 'patient' ? 'text-white' : 'text-muted-foreground'}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-base font-semibold mb-1 ${
                        role === 'patient' ? 'text-primary' : 'text-foreground'
                      }`}>
                        Sou Paciente
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Quero encontrar profissionais e cuidar da minha saúde mental
                      </p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      role === 'patient' ? 'border-primary bg-primary' : 'border-border'
                    }`}>
                      {role === 'patient' && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                  </div>
                </button>

                {/* Profissional */}
                <button
                  onClick={() => setRole('professional')}
                  className={`w-full p-5 rounded-xl text-left transition-all border-2 ${
                    role === 'professional'
                      ? 'bg-primary-lightest border-primary shadow-lg shadow-primary/10'
                      : 'bg-card border-border hover:border-primary/30 hover:bg-background'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      role === 'professional' ? 'bg-primary shadow-md shadow-primary/25' : 'bg-secondary'
                    }`}>
                      <Briefcase className={`w-6 h-6 ${role === 'professional' ? 'text-white' : 'text-muted-foreground'}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-base font-semibold mb-1 ${
                        role === 'professional' ? 'text-primary' : 'text-foreground'
                      }`}>
                        Sou Profissional
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Quero atender pacientes e gerenciar minha prática
                      </p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      role === 'professional' ? 'border-primary bg-primary' : 'border-border'
                    }`}>
                      {role === 'professional' && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                  </div>
                </button>

                {/* Empresa */}
                <button
                  onClick={() => setRole('company')}
                  className={`w-full p-5 rounded-xl text-left transition-all border-2 ${
                    role === 'company'
                      ? 'bg-primary-lightest border-primary shadow-lg shadow-primary/10'
                      : 'bg-card border-border hover:border-primary/30 hover:bg-background'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      role === 'company' ? 'bg-primary shadow-md shadow-primary/25' : 'bg-secondary'
                    }`}>
                      <Building2 className={`w-6 h-6 ${role === 'company' ? 'text-white' : 'text-muted-foreground'}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-base font-semibold mb-1 ${
                        role === 'company' ? 'text-primary' : 'text-foreground'
                      }`}>
                        Sou Empresa
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Quero oferecer benefício de saúde mental aos colaboradores
                      </p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      role === 'company' ? 'border-primary bg-primary' : 'border-border'
                    }`}>
                      {role === 'company' && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                  </div>
                </button>
              </div>

              <Button
                onClick={() => setStep(2)}
                className="w-full h-[48px] bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
              >
                Continuar
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          )}

          {/* Step 2: Formulário de Cadastro */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="p-8 animate-fadeIn">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setStep(1)}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Button>

              <div className="mb-6">
                <h2 className="text-xl font-semibold text-foreground mb-1">
                  {role === 'patient' ? 'Dados do Paciente' : role === 'professional' ? 'Dados do Profissional' : 'Dados da Empresa'}
                </h2>
                <p className="text-sm text-muted-foreground">
                  Preencha suas informações para criar sua conta
                </p>
              </div>

              <div className="space-y-4">
                {/* Nome Completo */}
                <div>
                  <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                    Nome Completo <span className="text-destructive">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                    <Input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ex: Maria Silva Santos"
                      required
                      className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                    E-mail <span className="text-destructive">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      required
                      className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Telefone */}
                  <div>
                    <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                      Telefone <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                      <Input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(11) 98765-4321"
                        required
                        className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                      />
                    </div>
                  </div>

                  {/* CPF */}
                  <div>
                    <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                      CPF <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                      <Input
                        type="text"
                        value={cpf}
                        onChange={(e) => setCpf(e.target.value)}
                        placeholder="000.000.000-00"
                        required
                        className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Campo condicional: Data de Nascimento (paciente) ou CRP (profissional) */}
                {role === 'patient' ? (
                  <div>
                    <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                      Data de Nascimento <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                      <Input
                        type="date"
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        required
                        className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                      Registro Profissional (CRP/CRM) <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                      <Input
                        type="text"
                        value={crp}
                        onChange={(e) => setCrp(e.target.value)}
                        placeholder="Ex: CRP 06/123456"
                        required
                        className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  {/* Senha */}
                  <div>
                    <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                      Senha <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                      <Input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Mínimo 8 caracteres"
                        required
                        minLength={8}
                        className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                      />
                    </div>
                  </div>

                  {/* Confirmar Senha */}
                  <div>
                    <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                      Confirmar Senha <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                      <Input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Digite novamente"
                        required
                        className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                      />
                    </div>
                    {password && confirmPassword && password !== confirmPassword && (
                      <p className="text-xs text-destructive mt-1">As senhas não coincidem</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Terms */}
              <div className="mt-6 p-4 bg-background rounded-lg">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Ao criar sua conta, você concorda com nossos{' '}
                  <Button type="button" variant="link" className="text-primary font-medium hover:underline p-0 h-auto">
                    Termos de Uso
                  </Button>{' '}
                  e{' '}
                  <Button type="button" variant="link" className="text-primary font-medium hover:underline p-0 h-auto">
                    Política de Privacidade
                  </Button>
                  .
                </p>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={!isFormValid() || loading}
                className={`w-full h-[48px] rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 mt-6 ${
                  isFormValid() && !loading
                    ? 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/25'
                    : 'bg-border text-placeholder cursor-not-allowed'
                }`}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Criando conta...
                  </>
                ) : (
                  <>
                    Criar Conta
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </form>
          )}
        </div>

        {/* Back to Login */}
        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Já tem uma conta?{' '}
            <Button
              variant="link"
              onClick={onBackToLogin}
              className="text-primary font-semibold hover:underline p-0 h-auto"
            >
              Faça login
            </Button>
          </p>
        </div>
      </div>
    </div>
  );
}
