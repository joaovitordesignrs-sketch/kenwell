import { useState } from 'react';
import { User, Building2, Clock, DollarSign, CheckCircle, X, ChevronRight, ChevronLeft, Mail, Lock, Phone, CreditCard, UserCircle } from 'lucide-react';
import { ScheduleBuilder } from './ScheduleBuilder';
import { KenwellLogo } from '../shared/KenwellLogo';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface ProfessionalOnboardingProps {
  userName: string;
  onComplete: () => void;
  onSkip: () => void;
}

const DAYS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
const DURATIONS = [
  { label: '30 min', value: '30' },
  { label: '45 min', value: '45' },
  { label: '50 min', value: '50' },
  { label: '60 min', value: '60' },
  { label: '90 min', value: '90' },
];
const PAYMENT_METHODS = ['PIX', 'Cartão de Crédito', 'Cartão de Débito', 'Boleto', 'Transferência'];
const SPECIALTIES = [
  'Psicólogo(a) Clínico(a)',
  'Psiquiatra',
  'Terapeuta',
  'Neuropsicólogo(a)',
  'Psicopedagogo(a)',
  'Outro',
];

export function ProfessionalOnboarding({ userName, onComplete, onSkip }: ProfessionalOnboardingProps) {
  const [currentStep, setCurrentStep] = useState(1);

  // Personal data state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [cpf, setCpfValue] = useState('');

  // Form state
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [crp, setCrp] = useState('');
  const [bio, setBio] = useState('');
  const [approach, setApproach] = useState('');
  const [availableDays, setAvailableDays] = useState<string[]>(['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta']);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('18:00');
  const [sessionInterval, setSessionInterval] = useState('15');
  const [sessionPrice, setSessionPrice] = useState('');
  const [sessionDuration, setSessionDuration] = useState('50');
  const [paymentMethods, setPaymentMethods] = useState<string[]>(['PIX', 'Cartão de Crédito']);

  const firstName = fullName.split(' ')[0] || userName.split(' ')[0];

  const steps = [
    { id: 1, title: 'Boas-vindas', icon: CheckCircle },
    { id: 2, title: 'Seu Perfil', icon: User },
    { id: 3, title: 'Disponibilidade', icon: Clock },
    { id: 4, title: 'Valores', icon: DollarSign },
    { id: 5, title: 'Tudo Pronto!', icon: CheckCircle },
  ];

  const toggleDay = (day: string) => {
    setAvailableDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const toggleSpecialty = (specialty: string) => {
    setSpecialties(prev =>
      prev.includes(specialty) ? prev.filter(s => s !== specialty) : [...prev, specialty]
    );
  };

  const togglePayment = (method: string) => {
    setPaymentMethods(prev =>
      prev.includes(method) ? prev.filter(m => m !== method) : [...prev, method]
    );
  };

  const canProceed = () => {
    if (currentStep === 1) return true; // Boas-vindas, sempre pode prosseguir
    if (currentStep === 2) {
      // Seu Perfil - dados pessoais + profissionais
      return (
        fullName.length > 0 &&
        email.length > 0 &&
        password.length >= 8 &&
        confirmPassword.length > 0 &&
        password === confirmPassword &&
        phone.length > 0 &&
        cpf.length > 0 &&
        specialties.length > 0 &&
        crp.length > 0
      );
    }
    if (currentStep === 3) return true; // Disponibilidade, sempre pode prosseguir
    if (currentStep === 4) return sessionPrice.length > 0 && paymentMethods.length > 0;
    return true;
  };

  const progress = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-primary-lightest via-primary-lightest to-background flex items-start justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
      {/* Skip button */}
      <Button
        onClick={onSkip}
        variant="outline"
        className="fixed top-4 right-4 sm:top-5 sm:right-5 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground-secondary transition-colors bg-card/80 backdrop-blur-sm px-3 py-2 rounded-full shadow-sm border border-border z-10"
      >
        <X className="w-3.5 h-3.5" />
        Pular configuração
      </Button>

      {/* Main Card */}
      <div className="w-full max-w-[900px] bg-card rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden my-20 sm:my-24">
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
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-semibold text-foreground leading-[36px] tracking-[-0.022em] mb-3">
                    Bem-vindo à Kenwell! 🎉
                  </h2>
                  <p className="text-sm text-foreground-secondary leading-[24px] mb-8">
                    Vamos configurar seu perfil profissional em poucos minutos para que você comece a receber pacientes o quanto antes.
                  </p>
                  <div className="space-y-3 mb-8">
                    {[
                      { icon: User, text: 'Configure seu perfil completo' },
                      { icon: Clock, text: 'Defina sua disponibilidade de horários' },
                      { icon: DollarSign, text: 'Escolha seus valores e forma de pagamento' },
                      { icon: CheckCircle, text: 'Pronto para receber os primeiros pacientes!' },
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
                  <div className="p-4 bg-primary-lightest rounded-lg border border-primary-border">
                    <p className="text-sm text-primary-darkest leading-[20px]">
                      ⏱️ <strong>Leva apenas 3 minutos</strong> para completar a configuração. Você pode editar essas informações a qualquer momento nas Configurações.
                    </p>
                  </div>
                </div>
              )}

              {/* ── Step 2: Seu Perfil (Dados Pessoais + Profissionais) ── */}
              {currentStep === 2 && (
                <div className="animate-fadeIn max-w-[560px]">
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-foreground leading-[32px] tracking-[-0.022em] mb-1">
                      Seu Perfil
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Preencha seus dados pessoais e informações profissionais
                    </p>
                  </div>

                  <div className="space-y-6">
                    {/* Dados Pessoais Section */}
                    <div className="p-5 bg-gradient-to-br from-background to-primary-lightest rounded-xl border border-border">
                      <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                        <UserCircle className="w-5 h-5 text-primary" />
                        Dados Pessoais
                      </h3>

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
                              className="w-full h-[48px] pl-11 pr-4 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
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
                                className="w-full h-[48px] pl-11 pr-4 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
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
                                className="w-full h-[48px] pl-11 pr-4 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                              />
                            </div>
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
                              onChange={(e) => setCpfValue(e.target.value)}
                              placeholder="000.000.000-00"
                              className="w-full h-[48px] pl-11 pr-4 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                            />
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
                                className="w-full h-[48px] pl-11 pr-4 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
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
                                className="w-full h-[48px] pl-11 pr-4 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                              />
                            </div>
                            {password && confirmPassword && password !== confirmPassword && (
                              <p className="text-xs text-destructive mt-1">As senhas não coincidem</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Dados Profissionais Section */}
                    <div className="p-5 bg-gradient-to-br from-primary-lightest to-background rounded-xl border border-border">
                      <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                        <User className="w-5 h-5 text-primary" />
                        Dados Profissionais
                      </h3>

                      <div className="space-y-4">
                        {/* Specialty Chips */}
                        <div>
                          <label className="block text-sm font-semibold text-[#374151] mb-2.5">
                            Especialidade <span className="text-destructive">*</span>
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {SPECIALTIES.map(spec => (
                              <Button
                                key={spec}
                                type="button"
                                onClick={() => toggleSpecialty(spec)}
                                variant={specialties.includes(spec) ? "default" : "outline"}
                                className={`h-[36px] px-4 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                                  specialties.includes(spec)
                                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                                    : 'bg-card text-foreground-secondary border border-border hover:border-primary/50'
                                }`}
                              >
                                {spec}
                                {specialties.includes(spec) && <X className="w-3.5 h-3.5" />}
                              </Button>
                            ))}
                          </div>
                          {specialties.length > 0 && (
                            <p className="text-xs text-primary mt-2">
                              <span className="font-semibold">{specialties.length}</span> {specialties.length === 1 ? 'selecionada' : 'selecionadas'}
                            </p>
                          )}
                        </div>

                        {/* CRP */}
                        <div>
                          <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                            Número de Registro (CRP/CRM) <span className="text-destructive">*</span>
                          </label>
                          <Input
                            type="text"
                            value={crp}
                            onChange={(e) => setCrp(e.target.value)}
                            placeholder="Ex: CRP 06/123456"
                            className="w-full h-[48px] px-4 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                          />
                        </div>

                        {/* Bio */}
                        <div>
                          <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                            Apresentação / Bio
                          </label>
                          <textarea
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            placeholder="Descreva sua experiência, abordagem e como você pode ajudar..."
                            rows={3}
                            className="w-full px-4 py-3 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all resize-none"
                          />
                          <p className="text-xs text-placeholder mt-1">{bio.length}/500 caracteres</p>
                        </div>

                        {/* Approach */}
                        <div>
                          <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                            Abordagem Terapêutica
                          </label>
                          <Input
                            type="text"
                            value={approach}
                            onChange={(e) => setApproach(e.target.value)}
                            placeholder="Ex: Terapia Cognitivo-Comportamental (TCC)"
                            className="w-full h-[48px] px-4 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Security Note */}
                    <div className="p-4 bg-primary-lightest rounded-lg border border-primary-border">
                      <p className="text-sm text-primary-darkest leading-[20px]">
                        🔒 <strong>Seus dados estão seguros.</strong> Utilizamos criptografia de ponta para proteger suas informações pessoais e profissionais.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* ── Step 3: Disponibilidade ── */}
              {currentStep === 3 && (
                <div className="animate-fadeIn max-w-[620px]">
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-foreground leading-[32px] tracking-[-0.022em] mb-1">
                      Sua Grade de Atendimento
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Configure horários personalizados para cada dia da semana. Você pode adicionar múltiplos blocos de atendimento por dia.
                    </p>
                  </div>

                  <ScheduleBuilder
                    sessionDuration={sessionDuration}
                    sessionInterval={sessionInterval}
                    onSessionDurationChange={setSessionDuration}
                    onSessionIntervalChange={setSessionInterval}
                  />
                </div>
              )}

              {/* ── Step 4: Valores ── */}
              {currentStep === 4 && (
                <div className="animate-fadeIn max-w-[520px]">
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-foreground leading-[32px] tracking-[-0.022em] mb-1">
                      Valores e Pagamento
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Configure o valor das suas consultas e como você prefere receber.
                    </p>
                  </div>

                  <div className="space-y-5">
                    {/* Price */}
                    <div>
                      <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                        Valor da consulta (R$) <span className="text-destructive">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-primary">R$</span>
                        <Input
                          type="number"
                          value={sessionPrice}
                          onChange={(e) => setSessionPrice(e.target.value)}
                          placeholder="0,00"
                          min="0"
                          className="w-full h-[52px] pl-12 pr-4 bg-background border-2 border-border rounded-lg text-lg font-semibold text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                        />
                      </div>
                      <p className="text-xs text-placeholder mt-1">
                        Média no mercado: R$ 150 – R$ 350 por sessão
                      </p>
                    </div>

                    {/* Duration */}
                    <div>
                      <label className="block text-sm font-semibold text-[#374151] mb-2.5">
                        Duração da sessão
                      </label>
                      <div className="flex gap-2 flex-wrap">
                        {DURATIONS.map(d => (
                          <Button
                            key={d.value}
                            onClick={() => setSessionDuration(d.value)}
                            variant={sessionDuration === d.value ? "default" : "outline"}
                            className={`h-[40px] px-4 rounded-md text-sm font-medium transition-all ${
                              sessionDuration === d.value
                                ? 'bg-primary text-white shadow-md shadow-primary/25 scale-105'
                                : 'bg-secondary text-foreground-secondary border border-border hover:border-primary/50'
                            }`}
                          >
                            {d.label}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Payment methods */}
                    <div>
                      <label className="block text-sm font-semibold text-[#374151] mb-2.5">
                        Formas de pagamento aceitas <span className="text-destructive">*</span>
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {PAYMENT_METHODS.map(method => (
                          <Button
                            key={method}
                            onClick={() => togglePayment(method)}
                            variant={paymentMethods.includes(method) ? "default" : "outline"}
                            className={`h-[36px] px-4 rounded-md text-sm font-medium transition-all flex items-center gap-1.5 ${
                              paymentMethods.includes(method)
                                ? 'bg-primary text-white shadow-md shadow-primary/25'
                                : 'bg-secondary text-foreground-secondary border border-border hover:border-primary/50'
                            }`}
                          >
                            <Building2 className="w-3.5 h-3.5" />
                            {method}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Online/In-person */}
                    <div>
                      <label className="block text-sm font-semibold text-[#374151] mb-2.5">
                        Modalidade de atendimento
                      </label>
                      <div className="flex gap-2">
                        {[
                          { label: '💻 Online', value: 'online' },
                          { label: '🏥 Presencial', value: 'presencial' },
                          { label: '🔄 Ambos', value: 'ambos' },
                        ].map(opt => (
                          <Button
                            key={opt.value}
                            variant="outline"
                            className="flex-1 h-[40px] rounded-md text-sm font-medium bg-primary-lightest text-primary border border-primary-border hover:bg-primary hover:text-white transition-all"
                          >
                            {opt.label}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── Step 5: Tudo Pronto! ── */}
              {currentStep === 5 && (
                <div className="animate-fadeIn max-w-[520px]">
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center mx-auto mb-5 shadow-xl shadow-primary/30">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-3xl font-semibold text-foreground leading-[36px] tracking-[-0.022em] mb-3">
                      Tudo Pronto, {firstName}! 🚀
                    </h2>
                    <p className="text-sm text-foreground-secondary leading-[24px]">
                      Seu perfil profissional foi configurado com sucesso. Você já pode começar a receber pacientes.
                    </p>
                  </div>

                  <div className="bg-background rounded-xl border border-border overflow-hidden mb-6">
                    <div className="px-5 py-3 border-b border-border bg-card">
                      <p className="text-sm font-semibold text-[#374151]">Resumo da configuração</p>
                    </div>
                    <div className="p-5 space-y-3">
                      {[
                        {
                          icon: User,
                          label: 'Especialidade',
                          value: specialties.join(', ') || 'Psicólogo(a) Clínico(a)',
                          color: 'bg-blue-50',
                          iconColor: 'text-blue-500',
                        },
                        {
                          icon: Clock,
                          label: 'Dias disponíveis',
                          value: `${availableDays.length} dias/semana`,
                          color: 'bg-purple-50',
                          iconColor: 'text-purple-500',
                        },
                        {
                          icon: Clock,
                          label: 'Horário',
                          value: `${startTime} às ${endTime}`,
                          color: 'bg-primary-lightest',
                          iconColor: 'text-primary',
                        },
                        {
                          icon: DollarSign,
                          label: 'Valor da sessão',
                          value: sessionPrice ? `R$ ${sessionPrice}` : 'Não configurado',
                          color: 'bg-amber-50',
                          iconColor: 'text-amber-500',
                        },
                        {
                          icon: Building2,
                          label: 'Pagamentos',
                          value: paymentMethods.slice(0, 2).join(', ') + (paymentMethods.length > 2 ? '...' : ''),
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
                      💡 <strong>Dica:</strong> Complete seu perfil nas Configurações adicionando foto, certificações e mais detalhes. Um perfil completo atrai até 3x mais pacientes!
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer navigation */}
            <div className="px-8 py-5 border-t border-secondary flex items-center justify-between bg-card">
              <Button
                onClick={() => setCurrentStep(s => Math.max(1, s - 1))}
                disabled={currentStep === 1}
                variant="ghost"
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

              {currentStep < 5 ? (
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
                  Acessar meu painel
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
