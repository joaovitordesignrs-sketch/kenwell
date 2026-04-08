import { useState } from 'react';
import { User, Heart, Calendar, CheckCircle, X, ChevronRight, ChevronLeft, Mail, Lock, Phone, CreditCard, UserCircle } from 'lucide-react';
import { KenwellLogo } from '../shared/KenwellLogo';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface PatientOnboardingProps {
  userName: string;
  onComplete: () => void;
  onSkip: () => void;
}

const CONCERNS = [
  'Ansiedade',
  'Depressão',
  'Estresse',
  'Relacionamentos',
  'Autoestima',
  'Trabalho/Carreira',
  'Luto',
  'Transtornos Alimentares',
  'Sono',
  'Outro',
];

const MODALITIES = [
  { value: 'online', label: '💻 Online', description: 'Atendimento por videochamada' },
  { value: 'presential', label: '🏥 Presencial', description: 'Consulta no consultório' },
  { value: 'both', label: '🔄 Ambos', description: 'Flexível conforme disponibilidade' },
];

export function PatientOnboarding({ userName, onComplete, onSkip }: PatientOnboardingProps) {
  const [currentStep, setCurrentStep] = useState(1);

  // Personal data
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [cpf, setCpf] = useState('');
  const [birthDate, setBirthDate] = useState('');

  // Preferences
  const [concerns, setConcerns] = useState<string[]>([]);
  const [modality, setModality] = useState('online');
  const [otherConcern, setOtherConcern] = useState('');

  const firstName = fullName.split(' ')[0] || userName.split(' ')[0];

  const steps = [
    { id: 1, title: 'Boas-vindas', icon: CheckCircle },
    { id: 2, title: 'Dados Pessoais', icon: UserCircle },
    { id: 3, title: 'Preferências', icon: Heart },
    { id: 4, title: 'Pronto!', icon: CheckCircle },
  ];

  const toggleConcern = (concern: string) => {
    setConcerns(prev =>
      prev.includes(concern) ? prev.filter(c => c !== concern) : [...prev, concern]
    );
  };

  const canProceed = () => {
    if (currentStep === 1) return true;
    if (currentStep === 2) {
      return (
        fullName.length > 0 &&
        email.length > 0 &&
        password.length >= 8 &&
        confirmPassword.length > 0 &&
        password === confirmPassword &&
        phone.length > 0 &&
        cpf.length > 0 &&
        birthDate.length > 0
      );
    }
    if (currentStep === 3) return concerns.length > 0;
    return true;
  };

  const progress = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-primary-lightest via-primary-lightest to-background flex items-start justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
      {/* Skip button */}
      <Button
        variant="outline"
        onClick={onSkip}
        className="fixed top-4 right-4 sm:top-5 sm:right-5 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground-secondary bg-card/80 backdrop-blur-sm px-3 py-2 rounded-full shadow-sm border border-border z-10"
      >
        <X className="w-3.5 h-3.5" />
        Pular configuração
      </Button>

      {/* Main Card */}
      <div className="w-full max-w-[800px] bg-card rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden my-20 sm:my-24">
        {/* Progress bar */}
        <div className="h-1.5 bg-secondary">
          <div
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex flex-col lg:flex-row min-h-[500px] max-h-[85vh]">
          {/* Left sidebar — Steps */}
          <div className="w-full lg:w-[220px] bg-background border-b lg:border-b-0 lg:border-r border-border p-4 sm:p-6 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible">
            {/* Logo */}
            <div className="mb-0 lg:mb-8 mr-6 lg:mr-0 flex-shrink-0">
              <KenwellLogo />
            </div>

            {/* Step list */}
            <div className="flex flex-row lg:flex-col gap-2 lg:gap-1 flex-1 items-center lg:items-stretch">
              {steps.map((step) => {
                const Icon = step.icon;
                const isDone = currentStep > step.id;
                const isCurrent = currentStep === step.id;
                return (
                  <div
                    key={step.id}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all flex-shrink-0 ${
                      isCurrent ? 'bg-primary/10' : ''
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                        isDone
                          ? 'bg-primary shadow-md shadow-primary/25'
                          : isCurrent
                          ? 'bg-primary shadow-md shadow-primary/25'
                          : 'bg-border'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle className="w-4 h-4 text-white" />
                      ) : (
                        <Icon className={`w-3.5 h-3.5 ${isCurrent ? 'text-white' : 'text-placeholder'}`} />
                      )}
                    </div>
                    <span
                      className={`text-sm font-medium transition-colors hidden lg:inline ${
                        isCurrent
                          ? 'text-primary'
                          : isDone
                          ? 'text-primary-dark'
                          : 'text-placeholder'
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Step counter */}
            <p className="text-xs text-placeholder mt-0 lg:mt-4 ml-auto lg:ml-0 flex-shrink-0">
              Passo {currentStep} de {steps.length}
            </p>
          </div>

          {/* Right content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 p-5 sm:p-6 lg:p-8 overflow-y-auto">

              {/* ── Step 1: Boas-vindas ── */}
              {currentStep === 1 && (
                <div className="animate-fadeIn max-w-[500px]">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-primary/25">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-semibold text-foreground leading-[36px] tracking-[-0.022em] mb-3">
                    Bem-vindo à Kenwell! 💚
                  </h2>
                  <p className="text-sm text-foreground-secondary leading-[24px] mb-8">
                    Estamos felizes em ter você aqui. Vamos criar sua conta para que você possa começar a cuidar da sua saúde mental com os melhores profissionais.
                  </p>
                  <div className="space-y-3 mb-8">
                    {[
                      { icon: UserCircle, text: 'Crie sua conta de forma rápida e segura' },
                      { icon: Heart, text: 'Conte-nos um pouco sobre você e suas necessidades' },
                      { icon: Calendar, text: 'Encontre e agende com profissionais qualificados' },
                    ].map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary-lightest rounded-full flex items-center justify-center flex-shrink-0">
                            <Icon className="w-4 h-4 text-primary" />
                          </div>
                          <span className="text-sm text-foreground-secondary">{item.text}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="p-4 bg-primary-lightest rounded-xl border border-primary-border">
                    <p className="text-sm text-primary-darkest leading-[20px]">
                      🔒 <strong>Seus dados estão seguros.</strong> Suas informações são protegidas e nunca serão compartilhadas sem sua autorização.
                    </p>
                  </div>
                </div>
              )}

              {/* ── Step 2: Dados Pessoais ── */}
              {currentStep === 2 && (
                <div className="animate-fadeIn max-w-[520px]">
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-foreground leading-[32px] tracking-[-0.022em] mb-1">
                      Seus Dados Pessoais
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
                        <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                        <Input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Ex: Maria Silva Santos"
                          className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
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
                            className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                          />
                        </div>
                      </div>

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
                            className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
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
                            className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                          />
                        </div>
                      </div>

                      {/* Data de Nascimento */}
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
                            className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                          />
                        </div>
                      </div>
                    </div>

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
                            className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                          />
                        </div>
                        {password && confirmPassword && password !== confirmPassword && (
                          <p className="text-xs text-destructive mt-1">As senhas não coincidem</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── Step 3: Preferências ── */}
              {currentStep === 3 && (
                <div className="animate-fadeIn max-w-[560px]">
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-foreground leading-[32px] tracking-[-0.022em] mb-1">
                      Suas Preferências
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Isso nos ajuda a encontrar os profissionais mais adequados para você
                    </p>
                  </div>

                  <div className="space-y-6">
                    {/* Concerns */}
                    <div>
                      <label className="block text-sm font-semibold text-[#374151] mb-2.5">
                        O que você gostaria de trabalhar? <span className="text-destructive">*</span>
                      </label>
                      <p className="text-xs text-muted-foreground mb-3">Selecione uma ou mais opções</p>
                      <div className="flex flex-wrap gap-2">
                        {CONCERNS.map(concern => (
                          <Button
                            key={concern}
                            type="button"
                            variant="outline"
                            onClick={() => toggleConcern(concern)}
                            className={`h-[36px] px-4 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                              concerns.includes(concern)
                                ? 'bg-primary text-white shadow-lg shadow-primary/25 border-primary hover:bg-primary/90'
                                : 'bg-secondary text-foreground-secondary border border-border hover:border-primary/50'
                            }`}
                          >
                            {concern}
                            {concerns.includes(concern) && <X className="w-3.5 h-3.5" />}
                          </Button>
                        ))}
                      </div>
                      {concerns.includes('Outro') && (
                        <Input
                          type="text"
                          value={otherConcern}
                          onChange={(e) => setOtherConcern(e.target.value)}
                          placeholder="Especifique..."
                          className="mt-3 w-full h-[48px] px-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                        />
                      )}
                    </div>

                    {/* Modality */}
                    <div>
                      <label className="block text-sm font-semibold text-[#374151] mb-2.5">
                        Como você prefere ser atendido?
                      </label>
                      <div className="grid gap-3">
                        {MODALITIES.map(mod => (
                          <Button
                            key={mod.value}
                            variant="outline"
                            onClick={() => setModality(mod.value)}
                            className={`p-4 h-auto rounded-lg text-left transition-all border-2 flex flex-col items-start ${
                              modality === mod.value
                                ? 'bg-primary-lightest border-primary shadow-md'
                                : 'bg-card border-border hover:border-primary/30'
                            }`}
                          >
                            <div className="flex items-start justify-between mb-1 w-full">
                              <span className={`text-sm font-semibold ${
                                modality === mod.value ? 'text-primary' : 'text-foreground'
                              }`}>
                                {mod.label}
                              </span>
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                modality === mod.value
                                  ? 'border-primary bg-primary'
                                  : 'border-border'
                              }`}>
                                {modality === mod.value && (
                                  <CheckCircle className="w-3 h-3 text-white" />
                                )}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground">{mod.description}</p>
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── Step 4: Pronto! ── */}
              {currentStep === 4 && (
                <div className="animate-fadeIn max-w-[520px]">
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center mx-auto mb-5 shadow-xl shadow-primary/30">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-3xl font-semibold text-foreground leading-[36px] tracking-[-0.022em] mb-3">
                      Pronto, {firstName}! 🎉
                    </h2>
                    <p className="text-sm text-foreground-secondary leading-[24px]">
                      Sua conta foi criada com sucesso. Você já pode começar a buscar profissionais e agendar suas consultas.
                    </p>
                  </div>

                  <div className="bg-background rounded-xl border border-border overflow-hidden mb-6">
                    <div className="px-5 py-3 border-b border-border bg-card">
                      <p className="text-sm font-semibold text-[#374151]">Suas informações</p>
                    </div>
                    <div className="p-5 space-y-3">
                      {[
                        {
                          icon: UserCircle,
                          label: 'Nome',
                          value: fullName,
                          color: 'bg-blue-50',
                          iconColor: 'text-blue-500',
                        },
                        {
                          icon: Mail,
                          label: 'E-mail',
                          value: email,
                          color: 'bg-purple-50',
                          iconColor: 'text-purple-500',
                        },
                        {
                          icon: Heart,
                          label: 'Interesses',
                          value: concerns.length > 0 ? `${concerns.length} selecionado(s)` : 'Não especificado',
                          color: 'bg-primary-lightest',
                          iconColor: 'text-primary',
                        },
                      ].map((item, i) => {
                        const Icon = item.icon;
                        return (
                          <div key={i} className="flex items-center gap-3">
                            <div className={`w-8 h-8 ${item.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                              <Icon className={`w-4 h-4 ${item.iconColor}`} />
                            </div>
                            <div className="flex-1 flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">{item.label}</span>
                              <span className="text-sm font-semibold text-foreground">{item.value}</span>
                            </div>
                            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="p-4 bg-primary-lightest rounded-lg border border-primary-border">
                    <p className="text-sm text-primary-darkest leading-[20px]">
                      💡 <strong>Próximo passo:</strong> Explore nossa plataforma, busque profissionais que se encaixam no seu perfil e agende sua primeira consulta!
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer navigation */}
            <div className="px-8 py-5 border-t border-secondary flex items-center justify-between bg-card">
              <Button
                variant="ghost"
                onClick={() => setCurrentStep(s => Math.max(1, s - 1))}
                disabled={currentStep === 1}
                className={`h-[44px] px-5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                  currentStep === 1
                    ? 'text-placeholder cursor-not-allowed'
                    : 'text-foreground-secondary hover:bg-secondary hover:text-foreground'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                Voltar
              </Button>

              <div className="flex items-center gap-2">
                {steps.map((s) => (
                  <div
                    key={s.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      s.id === currentStep
                        ? 'w-6 bg-primary'
                        : s.id < currentStep
                        ? 'w-2 bg-primary/50'
                        : 'w-2 bg-border'
                    }`}
                  />
                ))}
              </div>

              {currentStep < 4 ? (
                <Button
                  onClick={() => setCurrentStep(s => s + 1)}
                  disabled={!canProceed()}
                  className={`h-[44px] px-6 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                    canProceed()
                      ? 'bg-primary text-white hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/30'
                      : 'bg-secondary text-placeholder cursor-not-allowed'
                  }`}
                >
                  Próximo
                  <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  onClick={onComplete}
                  className="h-[44px] px-6 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/30 transition-all flex items-center gap-2"
                >
                  Começar a usar
                  <ChevronRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
