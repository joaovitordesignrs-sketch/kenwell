import { Calendar, ArrowRight, Shield, Clock, Heart, Star, CheckCircle, Search, Video } from 'lucide-react';
import { Button } from '../ui/button';

interface GuestHomeProps {
  onNavigateToSearch: () => void;
}

export function GuestHome({ onNavigateToSearch }: GuestHomeProps) {
  return (
    <div className="max-w-[1312px] mx-auto">
      {/* Welcome Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#D1FAE5" />
            <path d="M16 8C14.9 8 14 8.9 14 10C14 11.1 14.9 12 16 12C17.1 12 18 11.1 18 10C18 8.9 17.1 8 16 8ZM16 20C12.69 20 10 21.34 10 23V24H22V23C22 21.34 19.31 20 16 20Z" fill="#10B981" />
          </svg>
          <h1 className="text-3xl font-semibold text-foreground leading-[40px] tracking-[-0.022em]">
            Bem-vindo
          </h1>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          <Button className="flex items-center gap-2 h-10 px-4 rounded-sm text-sm font-medium shadow-sm">
            <div className="w-4 h-4">
              <svg viewBox="0 0 16 16" fill="none">
                <path d="M6.66667 2L2 6.66667L6.66667 11.3333" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M14 2V9.33333C14 10.0406 13.719 10.7189 13.219 11.219C12.7189 11.719 12.0406 12 11.3333 12H2" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            Início
          </Button>
          <Button
            variant="outline"
            onClick={onNavigateToSearch}
            className="flex items-center gap-2 h-10 px-4 bg-card text-foreground-secondary rounded-sm text-sm font-medium border border-border hover:bg-background"
          >
            <Search className="w-4 h-4" />
            Buscar Profissionais
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="mb-6">
        {/* Main Hero Card */}
        <div className="bg-foreground rounded-xl p-10 mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 h-8 px-4 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20">
              <Star className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-white">Sua jornada começa aqui</span>
            </div>

            <h1 className="text-4xl font-semibold text-white leading-[48px] tracking-[-0.025em] mb-4">
              Cuide da sua saúde mental com profissionais qualificados
            </h1>
            <p className="text-base text-white/80 leading-[24px] tracking-[-0.015em] mb-8">
              Conecte-se com psicólogos, psiquiatras e terapeutas especializados. Atendimento online, seguro e no seu tempo.
            </p>

            <Button
              onClick={onNavigateToSearch}
              className="flex items-center gap-3 h-12 px-6 rounded-sm font-semibold text-base"
            >
              <Calendar className="w-5 h-5" />
              Encontrar Profissional
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-card rounded-xl border border-border p-5 text-center">
            <p className="text-3xl font-semibold text-foreground leading-[40px] mb-1">500+</p>
            <p className="text-sm text-muted-foreground leading-[20px]">Profissionais</p>
          </div>

          <div className="bg-card rounded-xl border border-border p-5 text-center">
            <p className="text-3xl font-semibold text-foreground leading-[40px] mb-1">10k+</p>
            <p className="text-sm text-muted-foreground leading-[20px]">Consultas realizadas</p>
          </div>

          <div className="bg-card rounded-xl border border-border p-5 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <span className="text-3xl font-semibold text-foreground leading-[40px]">4.9</span>
              <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
            </div>
            <p className="text-sm text-muted-foreground leading-[20px]">Avaliação média</p>
          </div>
        </div>
      </div>

      {/* Como Funciona */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-foreground leading-[32px] tracking-[-0.019em] mb-6">
          Como funciona
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Step 1 */}
          <div className="bg-card rounded-xl border border-border p-6">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4 text-white font-bold text-lg">
              1
            </div>
            <h3 className="text-base font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-2">
              Escolha seu profissional
            </h3>
            <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
              Navegue por perfis detalhados, veja avaliações e encontre o especialista ideal para você
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-card rounded-xl border border-border p-6">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4 text-white font-bold text-lg">
              2
            </div>
            <h3 className="text-base font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-2">
              Agende sua consulta
            </h3>
            <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
              Escolha data e horário que funcionam para você. Processo rápido e simples
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-card rounded-xl border border-border p-6">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4 text-white font-bold text-lg">
              3
            </div>
            <h3 className="text-base font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-2">
              Comece sua jornada
            </h3>
            <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
              Acesse sua sessão online de forma segura, de onde estiver
            </p>
          </div>
        </div>
      </div>

      {/* Profissionais em Destaque */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold text-foreground leading-[32px] tracking-[-0.019em]">
            Profissionais em Destaque
          </h2>
          <Button
            variant="link"
            onClick={onNavigateToSearch}
            className="text-sm font-medium text-primary hover:text-primary-dark flex items-center gap-1"
          >
            Ver Todos
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Professional Preview 1 */}
          <div
            onClick={onNavigateToSearch}
            className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex gap-4">
              <img
                src="https://images.unsplash.com/photo-1733685318562-c726472bc1db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200"
                alt="Dra. Ana Silva"
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="text-base font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-1">
                  Dra. Ana Silva
                </h3>
                <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em] mb-2">
                  Psicóloga Clínica • 12 anos
                </p>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-medium text-foreground">4.9</span>
                  </div>
                  <span className="text-sm text-muted-foreground">(127 avaliações)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-primary-lightest text-primary rounded-md text-xs font-medium">
                    TCC
                  </span>
                  <span className="px-2 py-1 bg-info-light text-info rounded-md text-xs font-medium">
                    Ansiedade
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Preview 2 */}
          <div
            onClick={onNavigateToSearch}
            className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex gap-4">
              <img
                src="https://images.unsplash.com/photo-1771050889377-b68415885c64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200"
                alt="Dr. Carlos Mendes"
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="text-base font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-1">
                  Dr. Carlos Mendes
                </h3>
                <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em] mb-2">
                  Psicólogo • 8 anos
                </p>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-medium text-foreground">4.8</span>
                  </div>
                  <span className="text-sm text-muted-foreground">(89 avaliações)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-destructive-light text-destructive rounded-md text-xs font-medium">
                    Psicanálise
                  </span>
                  <span className="px-2 py-1 bg-purple-light text-purple rounded-md text-xs font-medium">
                    Relacionamentos
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Por que escolher */}
      <div className="bg-primary-lightest rounded-xl border border-primary-border p-8">
        <h2 className="text-2xl font-semibold text-foreground leading-[32px] tracking-[-0.019em] mb-6">
          Por que escolher a Kenwell?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-1">
                100% Seguro e Confidencial
              </h3>
              <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
                Seus dados e conversas são totalmente protegidos e sigilosos
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-1">
                Profissionais Verificados
              </h3>
              <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
                Todos os profissionais são registrados e verificados
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-1">
                Flexibilidade Total
              </h3>
              <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
                Escolha horários que se encaixam na sua rotina
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-1">
                Atendimento Humanizado
              </h3>
              <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
                Foco no seu bem-estar e desenvolvimento pessoal
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
