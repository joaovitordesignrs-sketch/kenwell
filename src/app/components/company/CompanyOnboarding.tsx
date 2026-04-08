import { useState } from 'react';
import {
  Building2,
  CheckCircle,
  Users,
  DollarSign,
  ChevronRight,
  ChevronLeft,
  Mail,
  Phone,
  MapPin,
  FileText,
  Upload,
  UserPlus
} from 'lucide-react';
import { KenwellLogo } from '../shared/KenwellLogo';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface CompanyOnboardingProps {
  companyName: string;
  onComplete: () => void;
  onSkip: () => void;
}

const PLAN_OPTIONS = [
  {
    id: 'basic',
    name: 'Básico',
    price: 65,
    sessions: 4,
    description: '4 sessões/mês por colaborador'
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 75,
    sessions: 8,
    description: '8 sessões/mês por colaborador',
    popular: true
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 95,
    sessions: 12,
    description: '12 sessões/mês por colaborador'
  },
];

const EMPLOYEE_RANGES = [
  { value: '1-10', label: '1-10 colaboradores', min: 1, max: 10, avgValue: 5 },
  { value: '11-25', label: '11-25 colaboradores', min: 11, max: 25, avgValue: 18 },
  { value: '26-50', label: '26-50 colaboradores', min: 26, max: 50, avgValue: 38 },
  { value: '51-100', label: '51-100 colaboradores', min: 51, max: 100, avgValue: 75 },
  { value: '101-250', label: '101-250 colaboradores', min: 101, max: 250, avgValue: 175 },
  { value: '251-500', label: '251-500 colaboradores', min: 251, max: 500, avgValue: 375 },
  { value: '501-1000', label: '501-1.000 colaboradores', min: 501, max: 1000, avgValue: 750 },
  { value: '1000+', label: 'Mais de 1.000 colaboradores', min: 1001, max: 10000, avgValue: 2000 },
];

export function CompanyOnboarding({ companyName, onComplete, onSkip }: CompanyOnboardingProps) {
  const [currentStep, setCurrentStep] = useState(1);

  // Company data
  const [razaoSocial, setRazaoSocial] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');

  // Plan & employees
  const [selectedPlan, setSelectedPlan] = useState('standard');
  const [employeeRange, setEmployeeRange] = useState('51-100');
  const [addMethod, setAddMethod] = useState<'manual' | 'csv' | 'later'>('later');

  const steps = [
    { id: 1, title: 'Boas-vindas', icon: CheckCircle },
    { id: 2, title: 'Dados da Empresa', icon: Building2 },
    { id: 3, title: 'Plano e Colaboradores', icon: Users },
    { id: 4, title: 'Pronto!', icon: CheckCircle },
  ];

  const canProceed = () => {
    // Showcase mode - always allow proceeding
    return true;
  };

  const progress = ((currentStep - 1) / (steps.length - 1)) * 100;

  const calculateMonthly = () => {
    const plan = PLAN_OPTIONS.find(p => p.id === selectedPlan);
    const employees = parseInt(EMPLOYEE_RANGES.find(e => e.value === employeeRange)?.avgValue || '0');
    return plan ? plan.price * employees : 0;
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-primary-lightest via-primary-lightest to-background flex items-start justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
      {/* Skip button */}
      <Button
        variant="outline"
        onClick={onSkip}
        className="fixed top-4 right-4 sm:top-5 sm:right-5 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground-secondary transition-colors bg-white/80 backdrop-blur-sm px-3 py-2 rounded-full shadow-sm border border-border z-10"
      >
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

        <div className="flex flex-col lg:flex-row min-h-[550px] max-h-[85vh]">
          {/* Left sidebar */}
          <div className="w-full lg:w-[220px] bg-background border-b lg:border-b-0 lg:border-r border-border p-4 sm:p-6">
            <div className="mb-6">
              <KenwellLogo />
            </div>

            <div className="space-y-1">
              {steps.map((step) => {
                const Icon = step.icon;
                const isDone = currentStep > step.id;
                const isCurrent = currentStep === step.id;
                return (
                  <div
                    key={step.id}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                      isCurrent ? 'bg-primary/10' : ''
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                        isDone || isCurrent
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
                      className={`text-sm font-medium transition-colors ${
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

            <p className="text-xs text-placeholder mt-4">
              Passo {currentStep} de {steps.length}
            </p>
          </div>

          {/* Right content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 p-5 sm:p-6 lg:p-8 overflow-y-auto">

              {/* Step 1: Boas-vindas */}
              {currentStep === 1 && (
                <div className="animate-fadeIn max-w-[540px]">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-primary/25">
                    <Building2 className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-semibold text-foreground leading-[36px] tracking-[-0.022em] mb-3">
                    Bem-vindo ao Kenwell! 🎉
                  </h2>
                  <p className="text-sm text-foreground-secondary leading-[24px] mb-8">
                    Vamos configurar a plataforma de bem-estar mental para sua empresa em poucos passos. Seus colaboradores terão acesso aos melhores profissionais.
                  </p>
                  <div className="space-y-3 mb-8">
                    {[
                      { icon: Building2, text: 'Configure os dados da sua empresa' },
                      { icon: Users, text: 'Escolha o plano e adicione colaboradores' },
                      { icon: DollarSign, text: 'Benefício por vida/colaborador com ROI comprovado' },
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
                      💼 <strong>Modelo B2B:</strong> Cobrança mensal por colaborador ativo com gestão completa de elegibilidade e analytics.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 2: Dados da Empresa */}
              {currentStep === 2 && (
                <div className="animate-fadeIn max-w-[560px]">
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-foreground leading-[32px] tracking-[-0.022em] mb-1">
                      Dados da Empresa
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Informações para contrato e faturamento
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                        Razão Social <span className="text-destructive">*</span>
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                        <Input
                          type="text"
                          value={razaoSocial}
                          onChange={(e) => setRazaoSocial(e.target.value)}
                          placeholder="Ex: Empresa Tecnologia LTDA"
                          className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                          CNPJ <span className="text-destructive">*</span>
                        </label>
                        <div className="relative">
                          <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                          <Input
                            type="text"
                            value={cnpj}
                            onChange={(e) => setCnpj(e.target.value)}
                            placeholder="00.000.000/0001-00"
                            className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                          />
                        </div>
                      </div>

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
                            placeholder="(11) 3456-7890"
                            className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                        E-mail Corporativo <span className="text-destructive">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                        <Input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="contato@empresa.com"
                          className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                        Endereço
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                        <Input
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Av. Paulista, 1000"
                          className="w-full h-[48px] pl-11 pr-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="col-span-2">
                        <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                          Cidade
                        </label>
                        <Input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="São Paulo"
                          className="w-full h-[48px] px-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                          UF
                        </label>
                        <Input
                          type="text"
                          value={state}
                          onChange={(e) => setState(e.target.value.toUpperCase())}
                          placeholder="SP"
                          maxLength={2}
                          className="w-full h-[48px] px-4 bg-background border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all uppercase"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Plano e Colaboradores */}
              {currentStep === 3 && (
                <div className="animate-fadeIn max-w-[620px]">
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-foreground leading-[32px] tracking-[-0.022em] mb-1">
                      Plano e Colaboradores
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Escolha o plano ideal e estime quantos colaboradores terão acesso
                    </p>
                  </div>

                  <div className="space-y-6">
                    {/* Plans */}
                    <div>
                      <label className="block text-sm font-semibold text-[#374151] mb-3">
                        Escolha o Plano <span className="text-destructive">*</span>
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {PLAN_OPTIONS.map(plan => (
                          <button
                            key={plan.id}
                            onClick={() => setSelectedPlan(plan.id)}
                            className={`relative p-4 rounded-xl text-left transition-all border-2 ${
                              selectedPlan === plan.id
                                ? 'bg-primary-lightest border-primary shadow-lg'
                                : 'bg-card border-border hover:border-primary/30'
                            }`}
                          >
                            {plan.popular && (
                              <div className="absolute -top-2 right-2 px-2 py-0.5 bg-primary text-white text-xs font-bold rounded-full">
                                POPULAR
                              </div>
                            )}
                            <p className="text-xs text-muted-foreground mb-1">{plan.name}</p>
                            <p className="text-2xl font-bold text-foreground mb-1">
                              R$ {plan.price}
                            </p>
                            <p className="text-xs text-muted-foreground">{plan.description}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Estimated Employees */}
                    <div>
                      <label className="block text-sm font-semibold text-[#374151] mb-3">
                        Quantos colaboradores terão acesso? <span className="text-destructive">*</span>
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {EMPLOYEE_RANGES.map(range => (
                          <button
                            key={range.value}
                            onClick={() => setEmployeeRange(range.value)}
                            className={`p-4 rounded-xl text-left transition-all border-2 ${
                              employeeRange === range.value
                                ? 'bg-primary-lightest border-primary shadow-md'
                                : 'bg-card border-border hover:border-primary/50 hover:shadow-sm'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-md flex items-center justify-center transition-colors ${
                                  employeeRange === range.value ? 'bg-primary' : 'bg-secondary'
                                }`}>
                                  <Users className={`w-5 h-5 ${
                                    employeeRange === range.value ? 'text-white' : 'text-muted-foreground'
                                  }`} />
                                </div>
                                <div>
                                  <p className={`text-sm font-semibold ${
                                    employeeRange === range.value ? 'text-primary' : 'text-foreground'
                                  }`}>
                                    {range.label.split(' ')[0]}
                                  </p>
                                  <p className="text-xs text-muted-foreground">colaboradores</p>
                                </div>
                              </div>
                              {employeeRange === range.value && (
                                <CheckCircle className="w-5 h-5 text-primary" />
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Estimate */}
                    <div className="p-5 bg-gradient-to-br from-primary to-primary-dark rounded-xl text-white">
                      <p className="text-sm opacity-90 mb-2">Investimento Mensal Estimado</p>
                      <p className="text-4xl font-bold mb-1">
                        R$ {calculateMonthly().toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                      <p className="text-xs opacity-80">
                        {EMPLOYEE_RANGES.find(e => e.value === employeeRange)?.avgValue || 0} colaboradores × R$ {PLAN_OPTIONS.find(p => p.id === selectedPlan)?.price || 0}/mês
                      </p>
                    </div>

                    {/* Add method */}
                    <div>
                      <label className="block text-sm font-semibold text-[#374151] mb-3">
                        Como deseja adicionar colaboradores?
                      </label>
                      <div className="space-y-2">
                        {[
                          { value: 'later' as const, icon: UserPlus, label: 'Adicionar depois', description: 'Configure agora e adicione colaboradores posteriormente' },
                          { value: 'manual' as const, icon: UserPlus, label: 'Adicionar manualmente', description: 'Inserir colaboradores um por um após o cadastro' },
                          { value: 'csv' as const, icon: Upload, label: 'Importar CSV', description: 'Upload de arquivo com lista de colaboradores' },
                        ].map(method => {
                          const Icon = method.icon;
                          return (
                            <button
                              key={method.value}
                              onClick={() => setAddMethod(method.value)}
                              className={`w-full p-4 rounded-lg text-left transition-all border-2 flex items-center gap-3 ${
                                addMethod === method.value
                                  ? 'bg-primary-lightest border-primary'
                                  : 'bg-card border-border hover:border-primary/30'
                              }`}
                            >
                              <div className={`w-10 h-10 rounded-md flex items-center justify-center ${
                                addMethod === method.value ? 'bg-primary' : 'bg-secondary'
                              }`}>
                                <Icon className={`w-5 h-5 ${addMethod === method.value ? 'text-white' : 'text-muted-foreground'}`} />
                              </div>
                              <div className="flex-1">
                                <p className={`text-sm font-semibold mb-0.5 ${
                                  addMethod === method.value ? 'text-primary' : 'text-foreground'
                                }`}>
                                  {method.label}
                                </p>
                                <p className="text-xs text-muted-foreground">{method.description}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Pronto! */}
              {currentStep === 4 && (
                <div className="animate-fadeIn max-w-[540px]">
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center mx-auto mb-5 shadow-xl shadow-primary/30">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-3xl font-semibold text-foreground leading-[36px] tracking-[-0.022em] mb-3">
                      Tudo Pronto! 🎉
                    </h2>
                    <p className="text-sm text-foreground-secondary leading-[24px]">
                      Sua conta corporativa foi criada com sucesso. Você já pode começar a adicionar colaboradores e gerenciar o benefício.
                    </p>
                  </div>

                  <div className="bg-background rounded-xl border border-border overflow-hidden mb-6">
                    <div className="px-5 py-3 border-b border-border bg-card">
                      <p className="text-sm font-semibold text-[#374151]">Resumo da Configuração</p>
                    </div>
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Empresa</span>
                        <span className="text-sm font-semibold text-foreground">{razaoSocial}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Plano</span>
                        <span className="text-sm font-semibold text-foreground">
                          {PLAN_OPTIONS.find(p => p.id === selectedPlan)?.name}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Colaboradores</span>
                        <span className="text-sm font-semibold text-foreground">{EMPLOYEE_RANGES.find(e => e.value === employeeRange)?.avgValue}</span>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        <span className="text-sm font-semibold text-[#374151]">Valor Mensal</span>
                        <span className="text-lg font-bold text-primary">
                          R$ {calculateMonthly().toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-primary-lightest rounded-lg border border-primary-border">
                    <p className="text-sm text-primary-darkest leading-[20px]">
                      💡 <strong>Próximos passos:</strong> Adicione colaboradores, configure subsídios por departamento e acompanhe métricas de bem-estar em tempo real.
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
                  Ir para o Dashboard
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
