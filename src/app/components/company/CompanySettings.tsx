import { useState } from 'react';
import { Building2, Mail, Phone, MapPin, Users, Save, Edit } from 'lucide-react';
import { User } from '../../types';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface CompanySettingsProps {
  user: User;
}

export function CompanySettings({ user }: CompanySettingsProps) {
  const [companyName, setCompanyName] = useState(user.name || 'Empresa');
  const [cnpj, setCnpj] = useState('12.345.678/0001-90');
  const [email, setEmail] = useState('contato@empresa.com');
  const [phone, setPhone] = useState('(11) 3456-7890');
  const [address, setAddress] = useState('Av. Paulista, 1000');
  const [city, setCity] = useState('São Paulo');
  const [state, setState] = useState('SP');
  const [zipCode, setZipCode] = useState('01310-100');

  const [sessionsPerEmployee, setSessionsPerEmployee] = useState('8');
  const [allowSelfRegistration, setAllowSelfRegistration] = useState(true);
  const [requireApproval, setRequireApproval] = useState(false);

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-foreground leading-[40px] tracking-[-0.022em] mb-2">
          Configurações
        </h1>
        <p className="text-sm text-muted-foreground leading-[22px] tracking-[-0.011em]">
          Gerencie informações da empresa e preferências do benefício
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Company Information */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">
                Informações da Empresa
              </h3>
              <Button variant="ghost" className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
                <Edit className="w-3.5 h-3.5" />
                Editar
              </Button>
            </div>

            <div className="space-y-4">
              {/* Company Name */}
              <div>
                <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                  Razão Social
                </label>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                  <Input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full h-[48px] pl-11 pr-4 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* CNPJ */}
                <div>
                  <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                    CNPJ
                  </label>
                  <Input
                    type="text"
                    value={cnpj}
                    onChange={(e) => setCnpj(e.target.value)}
                    className="w-full h-[48px] px-4 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                    Telefone
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                    <Input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-[48px] pl-11 pr-4 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                  E-mail de Contato
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-placeholder" />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-[48px] pl-11 pr-4 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                  />
                </div>
              </div>

              {/* Address */}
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
                    className="w-full h-[48px] pl-11 pr-4 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {/* City */}
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                    Cidade
                  </label>
                  <Input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-[48px] px-4 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                  />
                </div>

                {/* State */}
                <div>
                  <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                    Estado
                  </label>
                  <Input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    maxLength={2}
                    className="w-full h-[48px] px-4 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all uppercase"
                  />
                </div>
              </div>

              {/* ZIP Code */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                    CEP
                  </label>
                  <Input
                    type="text"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    className="w-full h-[48px] px-4 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Benefit Settings */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-6">
              Configurações do Benefício
            </h3>

            <div className="space-y-6">
              {/* Sessions per employee */}
              <div>
                <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                  Sessões por Colaborador/Mês
                </label>
                <select
                  value={sessionsPerEmployee}
                  onChange={(e) => setSessionsPerEmployee(e.target.value)}
                  className="w-full h-[48px] px-4 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                >
                  <option value="4">4 sessões/mês</option>
                  <option value="6">6 sessões/mês</option>
                  <option value="8">8 sessões/mês</option>
                  <option value="12">12 sessões/mês</option>
                  <option value="unlimited">Ilimitado</option>
                </select>
                <p className="text-xs text-muted-foreground mt-1.5">
                  Número máximo de sessões que cada colaborador pode agendar mensalmente
                </p>
              </div>

              {/* Self Registration */}
              <div className="p-4 bg-background rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-foreground mb-1">
                      Auto-cadastro de Colaboradores
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Permite que colaboradores com e-mail corporativo se cadastrem automaticamente
                    </p>
                  </div>
                  <button
                    onClick={() => setAllowSelfRegistration(!allowSelfRegistration)}
                    className={`ml-4 relative w-12 h-6 rounded-full transition-colors flex-shrink-0 ${
                      allowSelfRegistration ? 'bg-primary' : 'bg-border'
                    }`}
                  >
                    <div className={`absolute w-5 h-5 bg-card rounded-full top-0.5 transition-transform ${
                      allowSelfRegistration ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>
              </div>

              {/* Require Approval */}
              <div className="p-4 bg-background rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-foreground mb-1">
                      Aprovar Novos Cadastros
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Requer aprovação manual do RH antes de ativar novos colaboradores
                    </p>
                  </div>
                  <button
                    onClick={() => setRequireApproval(!requireApproval)}
                    className={`ml-4 relative w-12 h-6 rounded-full transition-colors flex-shrink-0 ${
                      requireApproval ? 'bg-primary' : 'bg-border'
                    }`}
                  >
                    <div className={`absolute w-5 h-5 bg-card rounded-full top-0.5 transition-transform ${
                      requireApproval ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button className="h-[48px] px-8 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-all shadow-md shadow-primary/20 flex items-center gap-2">
              <Save className="w-4 h-4" />
              Salvar Alterações
            </Button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Account Summary */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="text-base font-semibold text-foreground mb-4">
              Resumo da Conta
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-secondary">
                <span className="text-sm text-muted-foreground">Plano Atual</span>
                <span className="text-sm font-semibold text-foreground">Corporativo</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-secondary">
                <span className="text-sm text-muted-foreground">Colaboradores</span>
                <span className="text-sm font-semibold text-foreground">245 ativos</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-secondary">
                <span className="text-sm text-muted-foreground">Valor Mensal</span>
                <span className="text-sm font-semibold text-foreground">R$ 18.375,00</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-muted-foreground">Desde</span>
                <span className="text-sm font-semibold text-foreground">Jan/2024</span>
              </div>
            </div>
          </div>

          {/* Support */}
          <div className="bg-gradient-to-br from-primary-lightest to-primary-lightest rounded-2xl p-6 border border-primary-border">
            <h3 className="text-base font-semibold text-foreground mb-2">
              Precisa de Ajuda?
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Entre em contato com nosso time de suporte corporativo
            </p>
            <Button variant="outline" className="w-full h-[40px] bg-card border border-primary text-primary rounded-md text-sm font-semibold hover:bg-primary-lightest transition-all">
              Falar com Suporte
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
