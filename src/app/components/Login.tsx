import { useState } from 'react';
import { Sparkles, Brain, Heart, Calendar, Mail, Lock, ArrowRight, ArrowLeft } from 'lucide-react';
import { KenwellLogo } from './shared/KenwellLogo';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface LoginProps {
  onLogin: (role: 'patient' | 'professional' | 'company') => void;
  onBack?: () => void;
}

export function Login({ onLogin, onBack }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'patient' | 'professional' | 'company'>('patient');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(selectedRole);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-info/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-[1200px] bg-white/80 backdrop-blur-xl rounded-[32px] shadow-2xl overflow-hidden flex relative border border-white/50">
        {/* Left Side - Login Form */}
        <div className="w-full lg:w-1/2 p-12 relative z-10">
          {/* Back button */}
          {onBack && (
            <Button
              variant="ghost"
              onClick={onBack}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8 group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>Voltar</span>
            </Button>
          )}

          {/* Logo */}
          <div className="flex items-center gap-2 mb-12 group cursor-pointer">
            <KenwellLogo />
            <h1 className="text-2xl font-semibold text-primary transition-all group-hover:tracking-wide">
              Kenwell
            </h1>
          </div>

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-4xl font-semibold text-foreground leading-[40px] tracking-[-0.022em]">
                Bem-vindo de volta
              </h2>
              <Sparkles className="w-6 h-6 text-primary animate-pulse" />
            </div>
            <p className="text-base text-muted-foreground leading-[24px] tracking-[-0.015em]">
              Faça login para continuar sua jornada
            </p>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="text-sm font-medium text-foreground mb-3 block">
              Entrar como:
            </label>
            <div className="grid grid-cols-3 gap-2">
              <Button
                type="button"
                variant={selectedRole === 'patient' ? 'default' : 'outline'}
                onClick={() => setSelectedRole('patient')}
                className={`h-[52px] px-3 rounded-lg text-sm font-medium transition-all duration-300 relative overflow-hidden ${
                  selectedRole === 'patient'
                    ? 'bg-primary text-white shadow-lg shadow-primary/25 scale-105'
                    : 'bg-card text-foreground-secondary border-2 border-border hover:border-primary/50 hover:scale-105'
                }`}
              >
                {selectedRole === 'patient' && (
                  <div className="absolute inset-0 bg-white/10" />
                )}
                <span className="relative">Paciente</span>
              </Button>
              <Button
                type="button"
                variant={selectedRole === 'professional' ? 'default' : 'outline'}
                onClick={() => setSelectedRole('professional')}
                className={`h-[52px] px-3 rounded-lg text-sm font-medium transition-all duration-300 relative overflow-hidden ${
                  selectedRole === 'professional'
                    ? 'bg-primary text-white shadow-lg shadow-primary/25 scale-105'
                    : 'bg-card text-foreground-secondary border-2 border-border hover:border-primary/50 hover:scale-105'
                }`}
              >
                {selectedRole === 'professional' && (
                  <div className="absolute inset-0 bg-white/10" />
                )}
                <span className="relative">Profissional</span>
              </Button>
              <Button
                type="button"
                variant={selectedRole === 'company' ? 'default' : 'outline'}
                onClick={() => setSelectedRole('company')}
                className={`h-[52px] px-3 rounded-lg text-sm font-medium transition-all duration-300 relative overflow-hidden ${
                  selectedRole === 'company'
                    ? 'bg-primary text-white shadow-lg shadow-primary/25 scale-105'
                    : 'bg-card text-foreground-secondary border-2 border-border hover:border-primary/50 hover:scale-105'
                }`}
              >
                {selectedRole === 'company' && (
                  <div className="absolute inset-0 bg-white/10" />
                )}
                <span className="relative">Empresa</span>
              </Button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div className="group">
              <label htmlFor="email" className="text-sm font-medium text-foreground mb-2 block">
                E-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-placeholder transition-colors group-focus-within:text-primary" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full h-[52px] pl-12 pr-4 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="group">
              <label htmlFor="password" className="text-sm font-medium text-foreground mb-2 block">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-placeholder transition-colors group-focus-within:text-primary" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-[52px] pl-12 pr-4 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                />
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-border text-primary focus:ring-ring cursor-pointer" />
                <span className="text-sm text-foreground-secondary group-hover:text-foreground transition-colors">
                  Lembrar de mim
                </span>
              </label>
              <Button type="button" variant="link" className="text-sm font-medium text-primary hover:text-primary-dark transition-colors">
                Esqueceu a senha?
              </Button>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-[52px] bg-primary text-white rounded-lg text-base font-semibold hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30 transition-all hover:scale-105 flex items-center justify-center gap-2 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative">Entrar</span>
              <ArrowRight className="w-5 h-5 relative transition-transform group-hover:translate-x-1" />
            </Button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Não tem uma conta?{' '}
              <Button variant="link" className="font-medium text-primary hover:text-primary-dark transition-colors hover:underline">
                Cadastre-se gratuitamente
              </Button>
            </p>
          </div>
        </div>

        {/* Right Side - Illustration */}
        <div className="hidden lg:block w-1/2 bg-[#1e3a4c] relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#34D399]/10 rounded-full blur-2xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

          {/* Floating elements */}
          <div className="absolute top-20 right-20 w-16 h-16 bg-white/5 backdrop-blur-sm rounded-2xl rotate-12 animate-bounce" />
          <div className="absolute bottom-32 left-16 w-20 h-20 bg-white/5 backdrop-blur-sm rounded-3xl -rotate-12 animate-bounce delay-500" />

          <div className="relative z-10 h-full flex flex-col items-center justify-center p-12 text-white">
            <div className="mb-8">
              <div className="w-28 h-28 bg-white/10 backdrop-blur-sm rounded-[32px] flex items-center justify-center mb-6 shadow-2xl border border-white/10 hover:scale-110 transition-transform duration-500">
                <svg className="w-14 h-14 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
            </div>

            <h3 className="text-4xl font-semibold mb-4 text-center leading-tight">
              Cuide da sua<br />saúde mental
            </h3>
            <p className="text-base text-white/80 text-center max-w-md leading-relaxed">
              Conecte-se com profissionais qualificados e inicie sua jornada de bem-estar hoje mesmo
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 w-full max-w-md">
              <div className="text-center group cursor-pointer">
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 mb-3 border border-white/10 group-hover:bg-white/10 transition-all group-hover:scale-110">
                  <p className="text-4xl font-bold mb-0 text-white">
                    500+
                  </p>
                </div>
                <p className="text-sm text-white/70 font-medium">Profissionais</p>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 mb-3 border border-white/10 group-hover:bg-white/10 transition-all group-hover:scale-110">
                  <p className="text-4xl font-bold mb-0 text-white">
                    10k+
                  </p>
                </div>
                <p className="text-sm text-white/70 font-medium">Pacientes</p>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 mb-3 border border-white/10 group-hover:bg-white/10 transition-all group-hover:scale-110">
                  <p className="text-4xl font-bold mb-0 text-white">
                    4.9
                  </p>
                </div>
                <p className="text-sm text-white/70 font-medium">Avaliação</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
