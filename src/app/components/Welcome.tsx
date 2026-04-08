import { useState } from 'react';
import {
  Heart,
  UserCircle,
  Building2,
  ArrowRight,
  Sparkles,
  Calendar,
  Users,
  TrendingUp,
  Shield,
  CheckCircle,
  Video,
  Clock,
  Zap,
  Target
} from 'lucide-react';
import { KenwellLogo } from './shared/KenwellLogo';
import { Button } from './ui/button';

interface WelcomeProps {
  onSelectRole: (role: 'patient' | 'professional' | 'company') => void;
  onShowLogin: () => void;
}

export function Welcome({ onSelectRole, onShowLogin }: WelcomeProps) {
  const [hoveredCard, setHoveredCard] = useState<'patient' | 'professional' | 'company' | null>(null);

  const personas = [
    {
      id: 'patient' as const,
      title: 'Paciente',
      subtitle: 'Cuide da sua saúde mental',
      description: 'Encontre profissionais qualificados e agende sessões de terapia online',
      icon: Heart,
      accentIcon: Sparkles,
      color: '#10B981',
      colorHover: '#059669',
      gradient: 'from-primary to-primary-dark',
      bgGradient: 'from-primary-lightest to-white',
      ctaText: 'Começar como Paciente',
      features: [
        'Matching inteligente com profissionais',
        'Agendamento flexível',
        'Sessões por videochamada',
        'Ferramentas de autocuidado'
      ]
    },
    {
      id: 'professional' as const,
      title: 'Profissional',
      subtitle: 'Gerencie sua prática',
      description: 'Plataforma completa para atender pacientes e gerenciar sua agenda',
      icon: UserCircle,
      accentIcon: Target,
      color: '#3B82F6',
      colorHover: '#2563EB',
      gradient: 'from-[#3B82F6] to-[#2563EB]',
      bgGradient: 'from-[#EFF6FF] to-white',
      ctaText: 'Começar como Profissional',
      features: [
        'Dashboard completo',
        'Gestão de agenda e sessões',
        'Prontuário digital',
        'Controle financeiro'
      ]
    },
    {
      id: 'company' as const,
      title: 'Empresa',
      subtitle: 'Benefício corporativo',
      description: 'Ofereça saúde mental como benefício para seus colaboradores',
      icon: Building2,
      accentIcon: Zap,
      color: '#8B5CF6',
      colorHover: '#7C3AED',
      gradient: 'from-[#8B5CF6] to-[#7C3AED]',
      bgGradient: 'from-[#F5F3FF] to-white',
      ctaText: 'Começar como Empresa',
      features: [
        'Gestão de colaboradores',
        'Analytics de bem-estar',
        'Relatórios anonimizados',
        'Integração com RH'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-[#F0FDF4] relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-info/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 group cursor-pointer">
              <KenwellLogo />
              <h1 className="text-3xl font-semibold text-primary transition-all group-hover:tracking-wide">
                Kenwell
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4" />
                <span>Plataforma segura e certificada</span>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="container mx-auto px-6 py-12">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-border mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground-secondary">
                Bem-vindo à plataforma de saúde mental
              </span>
            </div>

            <h2 className="text-[56px] font-semibold text-foreground leading-[64px] tracking-[-0.022em] mb-6">
              Transforme o cuidado com a{' '}
              <span className="text-primary relative">
                saúde mental
                <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" fill="none">
                  <path d="M1 5.5C50 1.5 150 1.5 199 5.5" stroke="#10B981" strokeWidth="3" strokeLinecap="round" opacity="0.3"/>
                </svg>
              </span>
            </h2>

            <p className="text-xl text-muted-foreground leading-[32px] max-w-2xl mx-auto mb-4">
              Conectamos pacientes, profissionais e empresas em uma única plataforma integrada
            </p>

            <div className="flex items-center justify-center gap-8 mt-8">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-xl font-semibold text-foreground">10.000+</p>
                  <p className="text-sm text-muted-foreground">Usuários ativos</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Video className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-xl font-semibold text-foreground">50.000+</p>
                  <p className="text-sm text-muted-foreground">Sessões realizadas</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-xl font-semibold text-foreground">4.9/5.0</p>
                  <p className="text-sm text-muted-foreground">Avaliação média</p>
                </div>
              </div>
            </div>
          </div>

          {/* Persona Selection */}
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-semibold text-foreground mb-2">
              Como você quer conhecer a plataforma?
            </h3>
            <p className="text-base text-muted-foreground">
              Selecione uma opção para começar sua jornada
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
            {personas.map((persona) => {
              const Icon = persona.icon;
              const AccentIcon = persona.accentIcon;
              const isHovered = hoveredCard === persona.id;

              return (
                <button
                  key={persona.id}
                  onClick={() => onSelectRole(persona.id)}
                  onMouseEnter={() => setHoveredCard(persona.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`relative bg-gradient-to-br ${persona.bgGradient} rounded-3xl p-8 border-2 transition-all duration-500 text-left group overflow-hidden ${
                    isHovered
                      ? 'border-transparent shadow-2xl scale-[1.02] -translate-y-2'
                      : 'border-border hover:border-transparent shadow-lg'
                  }`}
                  style={{
                    boxShadow: isHovered ? `0 25px 50px -12px ${persona.color}40` : undefined
                  }}
                >
                  {/* Animated gradient border on hover */}
                  <div
                    className={`absolute inset-0 rounded-3xl transition-opacity duration-500 ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${persona.color}20, ${persona.colorHover}10)`,
                      zIndex: 0
                    }}
                  />

                  {/* Accent decoration */}
                  <div className="absolute top-6 right-6 opacity-10 transition-all duration-500 group-hover:opacity-20 group-hover:scale-110 group-hover:rotate-12">
                    <AccentIcon className="w-32 h-32" style={{ color: persona.color }} />
                  </div>

                  <div className="relative z-10">
                    {/* Icon with background */}
                    <div
                      className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 ${
                        isHovered ? 'scale-110 rotate-3' : ''
                      }`}
                      style={{
                        background: isHovered
                          ? `linear-gradient(135deg, ${persona.color}, ${persona.colorHover})`
                          : `${persona.color}15`
                      }}
                    >
                      <Icon
                        className="w-8 h-8 transition-all duration-500"
                        style={{ color: isHovered ? 'white' : persona.color }}
                      />
                    </div>

                    {/* Content */}
                    <h4 className="text-3xl font-semibold text-foreground mb-2 transition-colors">
                      {persona.title}
                    </h4>
                    <p
                      className="text-sm font-semibold mb-3 transition-all"
                      style={{ color: persona.color }}
                    >
                      {persona.subtitle}
                    </p>
                    <p className="text-sm text-muted-foreground leading-[22px] mb-6">
                      {persona.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-3 mb-8">
                      {persona.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 transition-all duration-300"
                          style={{
                            transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
                            transitionDelay: `${idx * 50}ms`
                          }}
                        >
                          <CheckCircle
                            className="w-4 h-4 mt-0.5 flex-shrink-0 transition-colors"
                            style={{ color: persona.color }}
                          />
                          <span className="text-sm text-foreground-secondary font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <div
                      className={`w-full h-[52px] rounded-xl flex items-center justify-center gap-2 font-semibold text-sm transition-all duration-500 ${
                        isHovered ? 'shadow-lg' : 'shadow-sm'
                      }`}
                      style={{
                        background: isHovered
                          ? `linear-gradient(135deg, ${persona.color}, ${persona.colorHover})`
                          : 'white',
                        color: isHovered ? 'white' : persona.color,
                        border: isHovered ? 'none' : `2px solid ${persona.color}30`
                      }}
                    >
                      <span>{persona.ctaText}</span>
                      <ArrowRight
                        className={`w-5 h-5 transition-transform duration-500 ${
                          isHovered ? 'translate-x-1' : ''
                        }`}
                      />
                    </div>
                  </div>

                  {/* Shine effect on hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 transition-opacity duration-700 ${
                      isHovered ? 'opacity-20' : ''
                    }`}
                    style={{
                      transform: isHovered ? 'translateX(100%)' : 'translateX(-100%)',
                      transition: 'transform 0.7s ease-in-out, opacity 0.7s ease-in-out'
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Login Link */}
          <div className="text-center">
            <div className="inline-flex flex-col items-center gap-3 bg-white/60 backdrop-blur-sm px-8 py-5 rounded-2xl border border-border">
              <p className="text-sm text-muted-foreground">
                Já tem uma conta?
              </p>
              <Button
                variant="link"
                onClick={onShowLogin}
                className="text-base font-semibold text-primary hover:text-primary-dark transition-all hover:scale-105 flex items-center gap-2 group"
              >
                <span>Fazer login</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="container mx-auto px-6 py-8 mt-16">
          <div className="flex items-center justify-between border-t border-border pt-8">
            <p className="text-sm text-muted-foreground">
              © 2024 Kenwell. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6">
              <Button variant="link" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Termos de Uso
              </Button>
              <Button variant="link" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Política de Privacidade
              </Button>
              <Button variant="link" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Ajuda
              </Button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
