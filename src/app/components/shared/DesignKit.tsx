import { useState } from 'react';
import {
  Search, User, Star, MapPin, Calendar, Video, Clock,
  ChevronRight, Bell, Home, DollarSign, CheckCircle,
  AlertCircle, Sparkles, X, FileText, Users, Settings
} from 'lucide-react';

type KitTab = 'atoms' | 'molecules' | 'organisms' | 'foundations';

// ─────────────────────────────────────────────
// Annotation Primitives
// ─────────────────────────────────────────────

function TokenRow({
  token, hex, usage,
}: { token: string; hex: string; usage: string }) {
  return (
    <div className="flex items-start gap-2 py-1.5 border-b border-[#F8FAFC] last:border-0">
      <div
        className="w-3.5 h-3.5 rounded-sm flex-shrink-0 mt-0.5 border border-[#E2E8F0] shadow-sm"
        style={{ backgroundColor: hex }}
      />
      <div className="flex-1 min-w-0">
        <code className="text-[11px] font-mono text-[#059669] block">{token}</code>
        <p className="text-[10px] text-[#94A3B8] font-mono">{hex}</p>
        <p className="text-[11px] text-[#64748B] leading-tight">{usage}</p>
      </div>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-1.5 border-b border-[#F8FAFC] last:border-0">
      <span className="text-[11px] text-[#64748B]">{label}</span>
      <code className="text-[11px] font-mono text-[#0F172A] bg-[#F1F5F9] px-1.5 py-0.5 rounded">
        {value}
      </code>
    </div>
  );
}

function StateBox({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex items-center justify-center">{children}</div>
      <span className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wide bg-white px-2 py-0.5 rounded-full border border-[#E2E8F0]">
        {label}
      </span>
    </div>
  );
}

function Frame({
  name, category, description, children, specs, tokens, wide = false,
}: {
  name: string; category: string; description: string;
  children: React.ReactNode;
  specs: Array<{ label: string; value: string }>;
  tokens: Array<{ token: string; hex: string; usage: string }>;
  wide?: boolean;
}) {
  return (
    <div className={`bg-white rounded-[20px] border border-[#E2E8F0] overflow-hidden shadow-sm ${wide ? 'col-span-2' : ''}`}>
      {/* Header */}
      <div className="px-5 pt-4 pb-3 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[10px] font-semibold text-[#64748B] uppercase tracking-[0.6px] bg-white px-2 py-0.5 rounded-full border border-[#E2E8F0]">
            {category}
          </span>
        </div>
        <h3 className="text-[15px] font-semibold text-[#0F172A]">{name}</h3>
        <p className="text-[12px] text-[#64748B] mt-0.5">{description}</p>
      </div>

      {/* Preview */}
      <div className="p-5 border-b border-[#F1F5F9] bg-[url('data:image/svg+xml,%3Csvg width=%2220%22 height=%2220%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Crect width=%2220%22 height=%2220%22 fill=%22white%22/%3E%3Cpath d=%22M0 0h1v1H0zM19 19h1v1h-1z%22 fill=%22%23F1F5F9%22/%3E%3C/svg%3E')]">
        <p className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-[0.5px] mb-4">
          Estados / Variantes
        </p>
        {children}
      </div>

      {/* Specs + Tokens */}
      <div className="grid grid-cols-2 divide-x divide-[#F1F5F9]">
        <div className="p-4">
          <p className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-[0.5px] mb-2">
            Especificações
          </p>
          {specs.map((s, i) => <SpecRow key={i} label={s.label} value={s.value} />)}
        </div>
        <div className="p-4">
          <p className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-[0.5px] mb-2">
            Tokens Utilizados
          </p>
          {tokens.map((t, i) => <TokenRow key={i} {...t} />)}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// ATOMS TAB
// ─────────────────────────────────────────────
function AtomsTab() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* Button Primary */}
      <Frame
        name="Button — Primary"
        category="Átomo · Interação"
        description="Ação principal da interface. Usado em CTAs, formulários e navegação."
        specs={[
          { label: 'Height', value: '48px' },
          { label: 'Padding X', value: '24px (px-6)' },
          { label: 'Border Radius', value: '12px' },
          { label: 'Font Size', value: '14px' },
          { label: 'Font Weight', value: '600 (Semibold)' },
          { label: 'Transition', value: 'all 200ms ease' },
        ]}
        tokens={[
          { token: '--color-primary', hex: '#10B981', usage: 'Background padrão' },
          { token: '--color-primary-dark', hex: '#059669', usage: 'Background hover/active' },
          { token: '--color-white', hex: '#FFFFFF', usage: 'Texto e ícone' },
          { token: '--shadow-primary', hex: '#10B981', usage: 'Box-shadow hover (30% opacity)' },
        ]}
      >
        <div className="flex flex-wrap gap-4 items-end">
          <StateBox label="Default">
            <button className="h-12 px-6 bg-[#10B981] text-white rounded-[12px] text-[14px] font-semibold">
              Confirmar
            </button>
          </StateBox>
          <StateBox label="Hover">
            <button className="h-12 px-6 bg-[#059669] text-white rounded-[12px] text-[14px] font-semibold shadow-lg shadow-[#10B981]/30 scale-[1.02]">
              Confirmar
            </button>
          </StateBox>
          <StateBox label="Loading">
            <button className="h-12 px-6 bg-[#10B981] text-white rounded-[12px] text-[14px] font-semibold opacity-80 flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Aguarde...
            </button>
          </StateBox>
          <StateBox label="Disabled">
            <button disabled className="h-12 px-6 bg-[#A7F3D0] text-white/70 rounded-[12px] text-[14px] font-semibold cursor-not-allowed">
              Confirmar
            </button>
          </StateBox>
        </div>
      </Frame>

      {/* Button Secondary */}
      <Frame
        name="Button — Secondary"
        category="Átomo · Interação"
        description="Ação secundária. Usado ao lado de ações primárias para cancelar ou voltar."
        specs={[
          { label: 'Height', value: '48px' },
          { label: 'Padding X', value: '24px (px-6)' },
          { label: 'Border Radius', value: '12px' },
          { label: 'Border Width', value: '2px' },
          { label: 'Font Size', value: '14px' },
          { label: 'Font Weight', value: '600 (Semibold)' },
        ]}
        tokens={[
          { token: '--color-white', hex: '#FFFFFF', usage: 'Background' },
          { token: '--color-border', hex: '#E2E8F0', usage: 'Border padrão' },
          { token: '--color-primary', hex: '#10B981', usage: 'Border no hover (50% opacity)' },
          { token: '--color-text-secondary', hex: '#475569', usage: 'Cor do texto' },
        ]}
      >
        <div className="flex flex-wrap gap-4 items-end">
          <StateBox label="Default">
            <button className="h-12 px-6 bg-white text-[#475569] border-2 border-[#E2E8F0] rounded-[12px] text-[14px] font-semibold">
              Cancelar
            </button>
          </StateBox>
          <StateBox label="Hover">
            <button className="h-12 px-6 bg-white text-[#475569] border-2 border-[#10B981]/50 rounded-[12px] text-[14px] font-semibold scale-[1.02]">
              Cancelar
            </button>
          </StateBox>
          <StateBox label="Disabled">
            <button disabled className="h-12 px-6 bg-[#F8FAFC] text-[#CBD5E1] border-2 border-[#F1F5F9] rounded-[12px] text-[14px] font-semibold cursor-not-allowed">
              Cancelar
            </button>
          </StateBox>
        </div>
      </Frame>

      {/* Button Ghost */}
      <Frame
        name="Button — Ghost / Text"
        category="Átomo · Interação"
        description="Ação terciária sem fundo. Usado para links e ações de baixa prioridade."
        specs={[
          { label: 'Height', value: '40px' },
          { label: 'Padding X', value: '16px (px-4)' },
          { label: 'Border Radius', value: '12px' },
          { label: 'Font Size', value: '13–14px' },
          { label: 'Font Weight', value: '600 (Semibold)' },
        ]}
        tokens={[
          { token: '--color-primary', hex: '#10B981', usage: 'Texto e ícone padrão' },
          { token: '--color-primary-dark', hex: '#059669', usage: 'Cor no hover' },
          { token: '--color-bg-surface', hex: '#F8FAFC', usage: 'Background sutil no hover' },
        ]}
      >
        <div className="flex flex-wrap gap-4 items-end">
          <StateBox label="Default">
            <button className="h-10 px-4 text-[#10B981] text-[14px] font-semibold flex items-center gap-1.5">
              Ver todos <ChevronRight className="w-4 h-4" />
            </button>
          </StateBox>
          <StateBox label="Hover">
            <button className="h-10 px-4 text-[#059669] text-[14px] font-semibold flex items-center gap-1.5 bg-[#ECFDF5] rounded-[12px]">
              Ver todos <ChevronRight className="w-4 h-4" />
            </button>
          </StateBox>
          <StateBox label="Danger">
            <button className="h-10 px-4 text-[#EF4444] text-[14px] font-semibold flex items-center gap-1.5 hover:bg-red-50 rounded-[12px]">
              Excluir
            </button>
          </StateBox>
        </div>
      </Frame>

      {/* Button Filter / Pill */}
      <Frame
        name="Button — Filter Pill"
        category="Átomo · Interação"
        description="Seletor de filtro estilo pílula. Usado em listas de categorias e filtros."
        specs={[
          { label: 'Height', value: '36–40px' },
          { label: 'Padding X', value: '16–20px' },
          { label: 'Border Radius', value: '10–12px' },
          { label: 'Font Size', value: '13–14px' },
          { label: 'Font Weight', value: '500 (Medium)' },
        ]}
        tokens={[
          { token: '--color-bg-surface', hex: '#F1F5F9', usage: 'Background idle' },
          { token: '--color-primary', hex: '#10B981', usage: 'Background selected + texto selected' },
          { token: '--color-text-secondary', hex: '#475569', usage: 'Texto idle' },
          { token: '--color-white', hex: '#FFFFFF', usage: 'Texto when selected' },
        ]}
      >
        <div className="flex flex-wrap gap-3 items-end">
          <StateBox label="Idle">
            <button className="h-10 px-5 bg-[#F1F5F9] text-[#475569] rounded-[12px] text-[14px] font-medium">
              Psicólogos
            </button>
          </StateBox>
          <StateBox label="Selected">
            <button className="h-10 px-5 bg-[#10B981] text-white rounded-[12px] text-[14px] font-medium shadow-lg shadow-[#10B981]/25 scale-105">
              Psiquiatras
            </button>
          </StateBox>
          <StateBox label="Hover">
            <button className="h-10 px-5 bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/30 rounded-[12px] text-[14px] font-medium">
              Terapeutas
            </button>
          </StateBox>
        </div>
      </Frame>

      {/* Input Field */}
      <Frame
        name="Input Field"
        category="Átomo · Formulário"
        description="Campo de texto padrão. Base para todos os campos de formulário da aplicação."
        specs={[
          { label: 'Height', value: '48px' },
          { label: 'Padding X', value: '16px (px-4)' },
          { label: 'Border Radius', value: '12px' },
          { label: 'Border Width', value: '2px' },
          { label: 'Font Size', value: '14px' },
          { label: 'Focus Ring', value: '2px / #10B981 20%' },
        ]}
        tokens={[
          { token: '--color-bg-surface', hex: '#F8FAFC', usage: 'Background do input' },
          { token: '--color-border', hex: '#E2E8F0', usage: 'Borda padrão' },
          { token: '--color-primary', hex: '#10B981', usage: 'Borda e ring no focus' },
          { token: '--color-text-primary', hex: '#0F172A', usage: 'Texto digitado' },
          { token: '--color-text-placeholder', hex: '#94A3B8', usage: 'Placeholder' },
          { token: '--color-error', hex: '#EF4444', usage: 'Borda no estado de erro' },
        ]}
      >
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-4">
            <StateBox label="Default">
              <input readOnly placeholder="Placeholder..." className="w-full h-12 px-4 bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-[12px] text-[14px] text-[#94A3B8]" />
            </StateBox>
            <StateBox label="Filled">
              <input readOnly value="Ana Carolina" className="w-full h-12 px-4 bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-[12px] text-[14px] text-[#0F172A]" />
            </StateBox>
            <StateBox label="Focus">
              <input readOnly value="Em edição..." className="w-full h-12 px-4 bg-white border-2 border-[#10B981] rounded-[12px] text-[14px] text-[#0F172A] ring-2 ring-[#10B981]/20 outline-none" />
            </StateBox>
            <StateBox label="Error">
              <div className="w-full space-y-1">
                <input readOnly value="email@invalido" className="w-full h-12 px-4 bg-white border-2 border-[#EF4444] rounded-[12px] text-[14px] text-[#0F172A] ring-2 ring-[#EF4444]/20 outline-none" />
                <p className="text-[11px] text-[#EF4444] flex items-center gap-1"><AlertCircle className="w-3 h-3" /> E-mail inválido</p>
              </div>
            </StateBox>
          </div>
          <StateBox label="Disabled">
            <input readOnly disabled placeholder="Campo desabilitado" className="w-full h-12 px-4 bg-[#F1F5F9] border-2 border-[#E2E8F0] rounded-[12px] text-[14px] text-[#CBD5E1] cursor-not-allowed" />
          </StateBox>
        </div>
      </Frame>

      {/* Badge / Tag */}
      <Frame
        name="Badge / Tag"
        category="Átomo · Feedback"
        description="Etiqueta de status ou categoria. Usado em especialidades, status de consultas e destaque."
        specs={[
          { label: 'Height', value: '24–28px' },
          { label: 'Padding X', value: '10–12px' },
          { label: 'Border Radius', value: '9999px (pill)' },
          { label: 'Font Size', value: '11–12px' },
          { label: 'Font Weight', value: '600 (Semibold)' },
        ]}
        tokens={[
          { token: '--color-primary-light', hex: '#D1FAE5', usage: 'Background tag success' },
          { token: '--color-primary', hex: '#10B981', usage: 'Texto tag success' },
          { token: '--color-warning-bg', hex: '#FEF3C7', usage: 'Background tag warning' },
          { token: '--color-warning', hex: '#D97706', usage: 'Texto tag warning' },
          { token: '--color-error-bg', hex: '#FEE2E2', usage: 'Background tag error' },
          { token: '--color-error', hex: '#EF4444', usage: 'Texto tag error' },
          { token: '--color-info-bg', hex: '#DBEAFE', usage: 'Background tag info' },
          { token: '--color-border', hex: '#E2E8F0', usage: 'Background tag neutro' },
        ]}
      >
        <div className="flex flex-wrap gap-3 items-center">
          <StateBox label="Success">
            <span className="px-3 py-1.5 bg-[#D1FAE5] text-[#10B981] rounded-full text-[11px] font-semibold">Confirmada</span>
          </StateBox>
          <StateBox label="Warning">
            <span className="px-3 py-1.5 bg-[#FEF3C7] text-[#D97706] rounded-full text-[11px] font-semibold">Pendente</span>
          </StateBox>
          <StateBox label="Error">
            <span className="px-3 py-1.5 bg-[#FEE2E2] text-[#EF4444] rounded-full text-[11px] font-semibold">Cancelada</span>
          </StateBox>
          <StateBox label="Info">
            <span className="px-3 py-1.5 bg-[#DBEAFE] text-[#3B82F6] rounded-full text-[11px] font-semibold">Online</span>
          </StateBox>
          <StateBox label="Neutro">
            <span className="px-3 py-1.5 bg-[#F1F5F9] text-[#64748B] rounded-full text-[11px] font-semibold">em 3 dias</span>
          </StateBox>
          <StateBox label="Destaque">
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-[#10B981] text-white rounded-full text-[11px] font-semibold shadow-md shadow-[#10B981]/25">
              <Sparkles className="w-3 h-3" /> Destaque
            </span>
          </StateBox>
        </div>
      </Frame>

      {/* Toggle Switch */}
      <Frame
        name="Toggle Switch"
        category="Átomo · Formulário"
        description="Controle binário on/off. Usado em configurações de notificações e disponibilidade."
        specs={[
          { label: 'Width', value: '44px' },
          { label: 'Height', value: '24px' },
          { label: 'Knob Size', value: '20×20px' },
          { label: 'Border Radius', value: '9999px' },
          { label: 'Transition', value: 'translate 200ms' },
        ]}
        tokens={[
          { token: '--color-border', hex: '#E2E8F0', usage: 'Background estado off' },
          { token: '--color-primary', hex: '#10B981', usage: 'Background estado on' },
          { token: '--color-white', hex: '#FFFFFF', usage: 'Knob (bolinha)' },
          { token: '--color-primary', hex: '#10B981', usage: 'Focus ring (20% opacity)' },
        ]}
      >
        <div className="flex gap-8 items-end">
          <StateBox label="Off">
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-[#E2E8F0] rounded-full peer after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-[#E2E8F0] after:rounded-full after:h-5 after:w-5 after:transition-all" />
            </label>
          </StateBox>
          <StateBox label="On">
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-[#10B981] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-[#E2E8F0] after:rounded-full after:h-5 after:w-5 after:transition-all" />
            </label>
          </StateBox>
          <StateBox label="Focus">
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-[#10B981] rounded-full ring-4 ring-[#10B981]/20 peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-[#E2E8F0] after:rounded-full after:h-5 after:w-5 after:transition-all" />
            </label>
          </StateBox>
          <StateBox label="Disabled Off">
            <label className="relative inline-flex items-center cursor-not-allowed opacity-40">
              <input type="checkbox" className="sr-only" disabled />
              <div className="w-11 h-6 bg-[#E2E8F0] rounded-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-[#E2E8F0] after:rounded-full after:h-5 after:w-5" />
            </label>
          </StateBox>
        </div>
      </Frame>

      {/* Avatar */}
      <Frame
        name="Avatar"
        category="Átomo · Identidade"
        description="Foto de perfil circular do usuário. Usado no header, cards e listas de pacientes."
        specs={[
          { label: 'Tamanhos', value: '32 / 56 / 64 / 80px' },
          { label: 'Border Radius', value: '9999px' },
          { label: 'Ring (default)', value: '4px solid #F1F5F9' },
          { label: 'Ring (header)', value: '4px solid #FFFFFF' },
          { label: 'Online dot', value: '20×20px' },
          { label: 'Online dot border', value: '2.4px solid #FFFFFF' },
        ]}
        tokens={[
          { token: '--color-primary', hex: '#10B981', usage: 'Online status dot' },
          { token: '--color-white', hex: '#FFFFFF', usage: 'Border do ring e do dot' },
          { token: '--color-border-light', hex: '#F1F5F9', usage: 'Ring nos cards de profissional' },
          { token: '--shadow-xl', hex: 'rgba(0,0,0,0.1)', usage: 'Sombra no avatar do header' },
        ]}
      >
        <div className="flex gap-8 items-end">
          <StateBox label="P (32px)">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1733685318562-c726472bc1db?w=64" className="w-8 h-8 rounded-full object-cover ring-2 ring-[#F1F5F9]" alt="" />
            </div>
          </StateBox>
          <StateBox label="M (56px)">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1733685318562-c726472bc1db?w=64" className="w-14 h-14 rounded-full object-cover shadow-md ring-[3px] ring-[#F1F5F9]" alt="" />
              <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#10B981] border-2 border-white rounded-full" />
            </div>
          </StateBox>
          <StateBox label="L (64px)">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1733685318562-c726472bc1db?w=64" className="w-16 h-16 rounded-full object-cover shadow-lg ring-4 ring-[#F1F5F9]" alt="" />
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-[#10B981] border-[2.4px] border-white rounded-full" />
            </div>
          </StateBox>
          <StateBox label="XL (80px)">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1733685318562-c726472bc1db?w=80" className="w-20 h-20 rounded-full object-cover shadow-xl ring-4 ring-white" alt="" />
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-[#10B981] border-[2.4px] border-white rounded-full" />
            </div>
          </StateBox>
          <StateBox label="Offline">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1771050889377-b68415885c64?w=64" className="w-16 h-16 rounded-full object-cover shadow-md ring-4 ring-[#F1F5F9] opacity-70" alt="" />
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-[#94A3B8] border-[2.4px] border-white rounded-full" />
            </div>
          </StateBox>
        </div>
      </Frame>

      {/* Chip / Filter Tag */}
      <Frame
        name="Chip / Filter Tag"
        category="Átomo · Seleção"
        description="Tag de seleção múltipla estilo chip. Usado em filtros de busca e categorias com multiselect."
        specs={[
          { label: 'Height', value: '36px' },
          { label: 'Padding X', value: '16px (px-4)' },
          { label: 'Border Radius', value: '9999px (pill)' },
          { label: 'Font Size', value: '13px' },
          { label: 'Font Weight', value: '500 (Medium)' },
          { label: 'Icon size', value: '14×14px (w-3.5)' },
        ]}
        tokens={[
          { token: '--color-bg-surface', hex: '#F1F5F9', usage: 'Background idle' },
          { token: '--color-text-secondary', hex: '#475569', usage: 'Texto idle' },
          { token: '--color-primary', hex: '#10B981', usage: 'Background selected + hover border' },
          { token: '--color-white', hex: '#FFFFFF', usage: 'Texto selected' },
          { token: '--shadow-primary', hex: '#10B981', usage: 'Box-shadow selected (25% opacity)' },
        ]}
      >
        <div className="flex flex-wrap gap-4 items-end">
          <StateBox label="Idle">
            <button className="h-[36px] px-4 bg-[#F1F5F9] text-[#475569] rounded-full text-[13px] font-medium">
              Psicologia
            </button>
          </StateBox>
          <StateBox label="Hover">
            <button className="h-[36px] px-4 bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/30 rounded-full text-[13px] font-medium scale-105">
              Psiquiatria
            </button>
          </StateBox>
          <StateBox label="Selected">
            <button className="h-[36px] px-4 bg-[#10B981] text-white rounded-full text-[13px] font-medium shadow-lg shadow-[#10B981]/25 scale-105 flex items-center gap-2">
              Terapia
              <X className="w-3.5 h-3.5" />
            </button>
          </StateBox>
          <StateBox label="Multiple">
            <div className="flex gap-2">
              <button className="h-[36px] px-4 bg-[#10B981] text-white rounded-full text-[13px] font-medium shadow-lg shadow-[#10B981]/25 flex items-center gap-2">
                Psicologia
                <X className="w-3.5 h-3.5" />
              </button>
              <button className="h-[36px] px-4 bg-[#10B981] text-white rounded-full text-[13px] font-medium shadow-lg shadow-[#10B981]/25 flex items-center gap-2">
                TCC
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </StateBox>
        </div>
      </Frame>

    </div>
  );
}

// ─────────────────────────────────────────────
// MOLECULES TAB
// ─────────────────────────────────────────────
function MoleculesTab() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* Form Field */}
      <Frame
        name="Form Field"
        category="Molécula · Formulário"
        description="Label + Input + mensagem auxiliar. Unidade base de todos os formulários."
        specs={[
          { label: 'Label font', value: '14px / Medium' },
          { label: 'Label gap', value: '8px (mb-2)' },
          { label: 'Input height', value: '48px' },
          { label: 'Helper font', value: '11–12px' },
          { label: 'Icon size', value: '16×16px (w-4)' },
          { label: 'Icon color', value: '#10B981' },
        ]}
        tokens={[
          { token: '--color-text-primary', hex: '#0F172A', usage: 'Label e texto digitado' },
          { token: '--color-primary', hex: '#10B981', usage: 'Ícone do label, border focus' },
          { token: '--color-bg-surface', hex: '#F8FAFC', usage: 'Background input' },
          { token: '--color-border', hex: '#E2E8F0', usage: 'Borda padrão' },
          { token: '--color-error', hex: '#EF4444', usage: 'Label e borda no estado error' },
          { token: '--color-text-placeholder', hex: '#94A3B8', usage: 'Placeholder' },
        ]}
      >
        <div className="grid grid-cols-1 gap-5">
          <StateBox label="Default">
            <div className="w-full">
              <label className="text-[14px] font-medium text-[#0F172A] mb-2 flex items-center gap-2">
                <User className="w-4 h-4 text-[#10B981]" /> Nome Completo
              </label>
              <input readOnly placeholder="Ex: Ana Carolina..." className="w-full h-12 px-4 bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-[12px] text-[14px] text-[#94A3B8]" />
            </div>
          </StateBox>
          <StateBox label="Focus / Active">
            <div className="w-full">
              <label className="text-[14px] font-medium text-[#10B981] mb-2 flex items-center gap-2">
                <User className="w-4 h-4 text-[#10B981]" /> Nome Completo
              </label>
              <input readOnly value="Ana Carolina Santos" className="w-full h-12 px-4 bg-white border-2 border-[#10B981] rounded-[12px] text-[14px] text-[#0F172A] ring-2 ring-[#10B981]/20 outline-none" />
              <p className="text-[11px] text-[#64748B] mt-1.5">Mínimo 3 caracteres</p>
            </div>
          </StateBox>
          <StateBox label="Error">
            <div className="w-full">
              <label className="text-[14px] font-medium text-[#EF4444] mb-2 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-[#EF4444]" /> E-mail
              </label>
              <input readOnly value="email@invalido" className="w-full h-12 px-4 bg-white border-2 border-[#EF4444] rounded-[12px] text-[14px] text-[#0F172A] ring-2 ring-[#EF4444]/20 outline-none" />
              <p className="text-[11px] text-[#EF4444] mt-1.5 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Formato de e-mail inválido</p>
            </div>
          </StateBox>
          <StateBox label="Success">
            <div className="w-full">
              <label className="text-[14px] font-medium text-[#10B981] mb-2 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#10B981]" /> CRP
              </label>
              <input readOnly value="CRP 06/123456" className="w-full h-12 px-4 bg-white border-2 border-[#10B981] rounded-[12px] text-[14px] text-[#0F172A] ring-2 ring-[#10B981]/10 outline-none" />
              <p className="text-[11px] text-[#10B981] mt-1.5 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Registro válido</p>
            </div>
          </StateBox>
        </div>
      </Frame>

      {/* Search Bar */}
      <Frame
        name="Search Bar"
        category="Molécula · Navegação"
        description="Campo de busca com ícone e botão CTA. Usado na home e página de busca."
        specs={[
          { label: 'Height', value: '60px' },
          { label: 'Border Radius', value: '16px' },
          { label: 'Padding Left', value: '56px (pl-14)' },
          { label: 'Icon size', value: '20×20px' },
          { label: 'Button height', value: '36px' },
          { label: 'Button radius', value: '10px' },
        ]}
        tokens={[
          { token: '--color-white', hex: '#FFFFFF', usage: 'Background do container' },
          { token: '--color-border', hex: '#E2E8F0', usage: 'Borda do container' },
          { token: '--color-text-placeholder', hex: '#94A3B8', usage: 'Ícone search e placeholder' },
          { token: '--color-primary', hex: '#10B981', usage: 'Background do botão "Buscar"' },
          { token: '--color-white', hex: '#FFFFFF', usage: 'Texto do botão "Buscar"' },
          { token: '--shadow-md', hex: 'rgba(0,0,0,0.1)', usage: 'Sombra do container' },
        ]}
      >
        <div className="space-y-5">
          <StateBox label="Default">
            <div className="relative w-full h-[60px]">
              <div className="absolute inset-0 bg-white rounded-[16px] border border-[#E2E8F0] shadow-md" />
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
              <div className="absolute inset-0 pl-14 pr-28 flex items-center text-[15px] text-[#94A3B8]">Buscar por especialidade...</div>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 h-9 px-4 bg-[#10B981] rounded-[10px] flex items-center gap-1.5">
                <span className="text-[13px] font-semibold text-white">Buscar</span>
                <ChevronRight className="w-3.5 h-3.5 text-white" />
              </div>
            </div>
          </StateBox>
          <StateBox label="Focus">
            <div className="relative w-full h-[60px]">
              <div className="absolute inset-0 bg-white rounded-[16px] border-2 border-[#10B981] shadow-md ring-2 ring-[#10B981]/20" />
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#10B981]" />
              <div className="absolute inset-0 pl-14 pr-28 flex items-center text-[15px] text-[#0F172A]">Psicólogo</div>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 h-9 px-4 bg-[#059669] rounded-[10px] flex items-center gap-1.5 shadow-lg shadow-[#10B981]/30">
                <span className="text-[13px] font-semibold text-white">Buscar</span>
                <ChevronRight className="w-3.5 h-3.5 text-white" />
              </div>
            </div>
          </StateBox>
        </div>
      </Frame>

      {/* Sidebar Nav Item */}
      <Frame
        name="Sidebar Nav Item"
        category="Molécula · Navegação"
        description="Item de menu da barra lateral. Dois estados: inativo e ativo (página atual)."
        specs={[
          { label: 'Width', value: '88px (w-[88px])' },
          { label: 'Height', value: '56px (h-14)' },
          { label: 'Border Radius', value: '16px' },
          { label: 'Icon size', value: '20×20px' },
          { label: 'Label font', value: '11px / Medium' },
          { label: 'Gap icon↔label', value: '4px (mb-1)' },
        ]}
        tokens={[
          { token: '--color-primary', hex: '#10B981', usage: 'Background active state' },
          { token: '--color-white', hex: '#FFFFFF', usage: 'Ícone e texto active' },
          { token: '--color-text-muted', hex: '#6a7282', usage: 'Ícone e texto idle' },
          { token: '--color-bg-hover', hex: '#F3F4F6', usage: 'Background no hover (idle)' },
          { token: '--shadow-primary', hex: '#10B981', usage: 'Box-shadow active (25% opacity)' },
        ]}
      >
        <div className="flex gap-3 items-end bg-[#F9FAFB] p-4 rounded-[16px] border border-[#E5E7EB]">
          {[
            { icon: Home, label: 'Home', active: true },
            { icon: Search, label: 'Buscar', active: false },
            { icon: Calendar, label: 'Consultas', active: false },
            { icon: FileText, label: 'Prontuário', active: false },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <StateBox key={i} label={item.active ? 'Active' : 'Idle'}>
                <button className={`w-14 h-14 flex flex-col items-center justify-center rounded-[16px] text-[11px] font-medium transition-all ${item.active ? 'bg-[#10B981] text-white shadow-lg shadow-[#10B981]/25' : 'text-[#6a7282] hover:bg-[#F3F4F6]'}`}>
                  <Icon className="w-5 h-5 mb-1" />
                  <span className="leading-none">{item.label}</span>
                </button>
              </StateBox>
            );
          })}
        </div>
      </Frame>

      {/* Stat Card */}
      <Frame
        name="Stat Card"
        category="Molécula · Dashboard"
        description="Card de métrica do painel do profissional. Ícone + label + valor + variação."
        specs={[
          { label: 'Border Radius', value: '20px' },
          { label: 'Padding', value: '24px (p-6)' },
          { label: 'Icon container', value: '48×48px / radius 12px' },
          { label: 'Value font', value: '28px / Bold' },
          { label: 'Label font', value: '13px / Regular' },
          { label: 'Badge font', value: '13px / Semibold' },
        ]}
        tokens={[
          { token: '--color-white', hex: '#FFFFFF', usage: 'Background do card' },
          { token: '--color-border', hex: '#E5E7EB', usage: 'Borda do card' },
          { token: '--color-primary-light', hex: '#D1FAE5', usage: 'Background da badge de variação' },
          { token: '--color-primary', hex: '#10B981', usage: 'Texto da badge de variação' },
          { token: '--color-text-muted', hex: '#6a7282', usage: 'Label do stat' },
          { token: '--color-text-primary', hex: '#101828', usage: 'Valor do stat' },
        ]}
      >
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Consultas Hoje', value: '8', change: '+2', icon: Calendar, iconBg: 'bg-blue-500' },
            { label: 'Pacientes Ativos', value: '45', change: '+5', icon: Users, iconBg: 'bg-purple-500' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <StateBox key={i} label={i === 0 ? 'Default' : 'Hover'}>
                <div className={`bg-white rounded-[20px] border border-[#E5E7EB] p-5 w-full ${i === 1 ? 'shadow-xl scale-[1.02]' : ''}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 ${stat.iconBg} rounded-[12px] flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="px-2.5 py-1 bg-[#D1FAE5] text-[#10B981] rounded-full text-[12px] font-semibold">{stat.change}</span>
                  </div>
                  <p className="text-[12px] text-[#6a7282] mb-0.5">{stat.label}</p>
                  <p className={`text-[24px] font-bold ${i === 1 ? 'text-[#10B981]' : 'text-[#101828]'}`}>{stat.value}</p>
                </div>
              </StateBox>
            );
          })}
        </div>
      </Frame>

      {/* Appointment Row */}
      <Frame
        name="Appointment Row"
        category="Molécula · Lista"
        description="Linha de consulta na agenda do profissional. Estados: confirmada e pendente."
        wide
        specs={[
          { label: 'Border Radius', value: '12px' },
          { label: 'Padding', value: '20px (p-5)' },
          { label: 'Time font', value: '18px / Bold' },
          { label: 'Divider', value: '1px / #E5E7EB' },
          { label: 'Status badge h', value: '28px' },
          { label: 'Action btn h', value: '40px' },
        ]}
        tokens={[
          { token: '--color-bg-surface', hex: '#F9FAFB', usage: 'Background da row' },
          { token: '--color-primary', hex: '#10B981', usage: 'Horário e badge "Confirmada"' },
          { token: '--color-primary-light', hex: '#D1FAE5', usage: 'Bg badge "Confirmada"' },
          { token: '--color-warning', hex: '#D97706', usage: 'Texto badge "Pendente"' },
          { token: '--color-warning-bg', hex: '#FEF3C7', usage: 'Bg badge "Pendente"' },
          { token: '--color-text-primary', hex: '#101828', usage: 'Nome do paciente' },
          { token: '--color-text-muted', hex: '#6a7282', usage: 'Tipo da consulta' },
        ]}
      >
        <div className="space-y-3">
          {[
            { patient: 'Maria Silva', time: '09:00', type: 'Primeira Consulta', status: 'confirmed' },
            { patient: 'João Santos', time: '14:00', type: 'Retorno', status: 'pending' },
          ].map((apt, i) => (
            <StateBox key={i} label={apt.status === 'confirmed' ? 'Confirmada' : 'Pendente'}>
              <div className="flex items-center justify-between p-5 bg-[#F9FAFB] rounded-[12px] w-full">
                <div className="flex items-center gap-4">
                  <p className="text-[18px] font-bold text-[#10B981] min-w-[60px]">{apt.time}</p>
                  <div className="w-px h-10 bg-[#E5E7EB]" />
                  <div>
                    <p className="text-[15px] font-semibold text-[#101828]">{apt.patient}</p>
                    <p className="text-[13px] text-[#6a7282]">{apt.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center h-7 px-3 rounded-full text-[12px] font-semibold ${apt.status === 'confirmed' ? 'bg-[#D1FAE5] text-[#10B981]' : 'bg-[#FEF3C7] text-[#D97706]'}`}>
                    {apt.status === 'confirmed' ? 'Confirmada' : 'Pendente'}
                  </span>
                  <button className="h-10 px-4 bg-[#10B981] text-white rounded-[12px] text-[13px] font-semibold">Iniciar</button>
                </div>
              </div>
            </StateBox>
          ))}
        </div>
      </Frame>

      {/* Notification Toggle Row */}
      <Frame
        name="Notification Toggle Row"
        category="Molécula · Configurações"
        description="Linha de configuração com label, descrição e toggle. Usado em Settings."
        specs={[
          { label: 'Padding Y', value: '16px (py-4)' },
          { label: 'Border bottom', value: '1px / #F1F5F9' },
          { label: 'Label font', value: '15px / Medium' },
          { label: 'Description font', value: '13px' },
          { label: 'Toggle w/h', value: '44×24px' },
        ]}
        tokens={[
          { token: '--color-text-primary', hex: '#0F172A', usage: 'Texto do label' },
          { token: '--color-text-muted', hex: '#64748B', usage: 'Texto da descrição' },
          { token: '--color-border-light', hex: '#F1F5F9', usage: 'Divisória entre rows' },
          { token: '--color-primary', hex: '#10B981', usage: 'Toggle ativo' },
          { token: '--color-border', hex: '#E2E8F0', usage: 'Toggle inativo' },
        ]}
      >
        <div className="space-y-0 w-full">
          {[
            { label: 'Lembretes de consultas', desc: 'Receba lembretes antes das consultas', checked: true },
            { label: 'Novos profissionais', desc: 'Seja notificado sobre novos profissionais', checked: false },
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between py-4 border-b border-[#F1F5F9] last:border-0">
              <div>
                <p className="text-[15px] font-medium text-[#0F172A] mb-0.5">{item.label}</p>
                <p className="text-[13px] text-[#64748B]">{item.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer ml-4">
                <input type="checkbox" className="sr-only peer" defaultChecked={item.checked} />
                <div className={`w-11 h-6 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-[#E2E8F0] after:rounded-full after:h-5 after:w-5 after:transition-all ${item.checked ? 'bg-[#10B981]' : 'bg-[#E2E8F0]'}`} />
              </label>
            </div>
          ))}
        </div>
      </Frame>

    </div>
  );
}

// ─────────────────────────────────────────────
// ORGANISMS TAB
// ─────────────────────────────────────────────
function OrganismsTab() {
  return (
    <div className="space-y-6">

      {/* Professional Card */}
      <Frame
        name="Professional Card"
        category="Organismo · Catálogo"
        description="Card completo do profissional. Exibido na busca e na home. Contém avatar, rating, badge de destaque, especialidade, localização, tags e preço."
        wide
        specs={[
          { label: 'Border Radius', value: '20px' },
          { label: 'Border', value: '1px solid #E2E8F0' },
          { label: 'Padding topo', value: '24px (p-6)' },
          { label: 'Avatar size', value: '64×64px' },
          { label: 'Avatar ring', value: '4px / #F1F5F9' },
          { label: 'Price font', value: '18px / Bold' },
          { label: 'CTA height', value: '40px' },
          { label: 'Tag radius', value: '12px' },
          { label: 'Location radius', value: '10px' },
        ]}
        tokens={[
          { token: '--color-white', hex: '#FFFFFF', usage: 'Background do card' },
          { token: '--color-border', hex: '#E2E8F0', usage: 'Borda do card' },
          { token: '--color-primary', hex: '#10B981', usage: 'Badge Destaque, dot online, tags, pin, preço CTA' },
          { token: '--color-primary-lighter', hex: '#ECFDF5', usage: 'Background das tags de especialidade' },
          { token: '--color-primary-light', hex: '#D1FAE5', usage: 'Background badge de experiência' },
          { token: '--color-bg-surface', hex: '#F8FAFC', usage: 'Background da linha de localização' },
          { token: '--color-border-light', hex: '#F1F5F9', usage: 'Divisória entre conteúdo e rodapé' },
          { token: '--color-warning', hex: '#FBBF24', usage: 'Estrela de rating (fill)' },
          { token: '--color-text-primary', hex: '#0F172A', usage: 'Nome e preço' },
          { token: '--color-text-muted', hex: '#64748B', usage: 'Especialidade e reviews' },
          { token: '--color-text-secondary', hex: '#475569', usage: 'Localização' },
        ]}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: 'Dra. Ana Silva', specialty: 'Psicóloga Clínica', exp: '12 anos', rating: 4.9, reviews: 127, location: 'São Paulo, SP', price: 180, tags: ['TCC', 'Ansiedade'], featured: true, state: 'Default' },
            { name: 'Dr. Carlos Mendes', specialty: 'Psiquiatra', exp: '15 anos', rating: 5.0, reviews: 203, location: 'Rio de Janeiro, RJ', price: 250, tags: ['Depressão', 'Burnout'], featured: true, state: 'Hover' },
            { name: 'Dra. Maria Santos', specialty: 'Psicóloga Clínica', exp: '10 anos', rating: 4.9, reviews: 156, location: 'Belo Horizonte, MG', price: 170, tags: ['TCC'], featured: false, state: 'Sem destaque' },
          ].map((pro, i) => (
            <div key={i} className="flex flex-col gap-2">
              <span className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wide text-center">{pro.state}</span>
              <div className={`relative bg-white border border-[#E2E8F0] rounded-[20px] overflow-hidden ${i === 1 ? 'shadow-2xl scale-[1.01]' : 'shadow-sm'}`}>
                {pro.featured && (
                  <div className="absolute right-3 top-3 flex items-center gap-1.5 px-2.5 h-7 bg-[#10B981] rounded-full shadow-md">
                    <Sparkles className="w-3 h-3 text-white" />
                    <span className="text-[11px] font-semibold text-white">Destaque</span>
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="relative flex-shrink-0">
                      <img src={`https://images.unsplash.com/photo-1733685318562-c726472bc1db?w=64`} className="w-14 h-14 rounded-full object-cover ring-4 ring-[#F1F5F9]" alt="" />
                      <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#10B981] border-2 border-white rounded-full" />
                    </div>
                    <div className="flex-1 pt-0.5">
                      <p className={`text-[14px] font-semibold leading-[20px] mb-0.5 ${i === 1 ? 'text-[#10B981]' : 'text-[#0F172A]'}`}>{pro.name}</p>
                      <p className="text-[12px] text-[#64748B] mb-1.5">{pro.specialty}</p>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-[#FBBF24] fill-[#FBBF24]" />
                        <span className="text-[12px] font-semibold text-[#0F172A]">{pro.rating}</span>
                        <span className="text-[11px] text-[#64748B]">({pro.reviews})</span>
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center h-6 px-2 bg-[#D1FAE5] rounded-full text-[10px] font-semibold text-[#10B981] mb-2">{pro.exp} de experiência</span>
                  <div className="flex items-center gap-1.5 bg-[#F8FAFC] rounded-[8px] px-2 py-1.5 mb-2">
                    <MapPin className="w-3 h-3 text-[#10B981]" />
                    <span className="text-[11px] text-[#475569]">{pro.location}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {pro.tags.map((t, j) => <span key={j} className="px-2 py-0.5 bg-[#ECFDF5] rounded-[8px] text-[10px] font-semibold text-[#10B981]">{t}</span>)}
                  </div>
                </div>
                <div className="flex items-center justify-between px-5 py-3 border-t border-[#F1F5F9]">
                  <div>
                    <p className="text-[9px] font-semibold text-[#64748B] uppercase tracking-wide">A partir de</p>
                    <p className="text-[16px] font-bold text-[#0F172A]">R$ {pro.price}</p>
                  </div>
                  <button className="h-9 px-4 bg-[#10B981] rounded-[10px] text-[12px] font-semibold text-white hover:bg-[#059669]">Ver Perfil</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Frame>

      {/* Hero CTA Card */}
      <Frame
        name="Hero CTA — Primeira Consulta"
        category="Organismo · Home"
        description="Card hero de call-to-action para novos usuários. Background em gradiente esmeralda + imagem com overlay + conteúdo textual."
        wide
        specs={[
          { label: 'Height', value: '324px' },
          { label: 'Border Radius', value: '20px' },
          { label: 'Gradient', value: '#059669 → #10B981 → #34D399' },
          { label: 'Image opacity', value: '70%' },
          { label: 'Overlay', value: 'black 50% → transparent' },
          { label: 'Badge font', value: '12px / Semibold' },
          { label: 'Title font', value: '26px / Semibold' },
          { label: 'CTA height', value: '44px / radius 12px' },
        ]}
        tokens={[
          { token: '--color-primary-dark', hex: '#059669', usage: 'Início do gradiente' },
          { token: '--color-primary', hex: '#10B981', usage: 'Meio do gradiente' },
          { token: '--color-primary-accent', hex: '#34D399', usage: 'Fim do gradiente' },
          { token: '--color-white', hex: '#FFFFFF', usage: 'Background do CTA button' },
          { token: '--color-primary-dark', hex: '#059669', usage: 'Texto do CTA button' },
          { token: '--color-white-20', hex: 'rgba(255,255,255,0.2)', usage: 'Badge "Novo por aqui?"' },
          { token: '--color-white-10', hex: 'rgba(255,255,255,0.1)', usage: 'Círculos decorativos' },
          { token: '--shadow-xl', hex: 'rgba(0,0,0,0.1)', usage: 'Sombra externa do card' },
        ]}
      >
        <div className="relative bg-gradient-to-b from-[#059669] via-[#10b981] to-[#34d399] h-[200px] overflow-hidden rounded-[20px] shadow-xl">
          <div className="absolute -right-6 -top-8 w-40 h-40 bg-white/10 rounded-full" />
          <div className="absolute right-24 -bottom-12 w-32 h-32 bg-white/10 rounded-full" />
          <div className="absolute inset-0 opacity-40 bg-gradient-to-r from-black/50 to-transparent" />
          <button className="absolute right-3 top-3 w-7 h-7 bg-white/20 rounded-full flex items-center justify-center"><X className="w-3.5 h-3.5 text-white" /></button>
          <div className="absolute inset-0 flex flex-col justify-center px-6">
            <div className="inline-flex items-center gap-2 h-7 px-3 bg-white/20 rounded-full w-fit mb-3">
              <Sparkles className="w-3 h-3 text-white" />
              <span className="text-[11px] font-semibold text-white uppercase tracking-[0.3px]">Novo por aqui?</span>
            </div>
            <h2 className="text-[20px] font-semibold text-white leading-[28px] mb-3">Faça sua primeira<br />consulta online</h2>
            <button className="inline-flex items-center gap-2 h-10 px-5 bg-white rounded-[12px] shadow-lg w-fit">
              <span className="text-[13px] font-semibold text-[#059669]">Buscar profissionais</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#059669]" />
            </button>
          </div>
        </div>
      </Frame>

      {/* Next Appointment Banner */}
      <Frame
        name="Próxima Consulta Banner"
        category="Organismo · Home"
        description="Banner destacado da próxima consulta agendada. Borda esmeralda + accent bar lateral + countdown badge."
        wide
        specs={[
          { label: 'Border Radius', value: '20px' },
          { label: 'Border', value: '2px / #10B981 20%' },
          { label: 'Accent bar', value: '6px wide / left side' },
          { label: 'Padding', value: '20px (p-5)' },
          { label: 'Avatar', value: '56×56px' },
          { label: 'Action btn h', value: '40px' },
        ]}
        tokens={[
          { token: '--color-white', hex: '#FFFFFF', usage: 'Background do card' },
          { token: '--color-primary', hex: '#10B981', usage: 'Accent bar, ícones, badge countdown, botão Entrar' },
          { token: '--color-primary-lighter', hex: '#ECFDF5', usage: 'Background do badge "em X dias"' },
          { token: '--color-primary-dark', hex: '#059669', usage: 'Texto do badge countdown' },
          { token: '--color-bg-surface', hex: '#F8FAFC', usage: 'Background do botão secundário' },
          { token: '--color-border', hex: '#E2E8F0', usage: 'Borda do botão "Reagendar"' },
        ]}
      >
        <div className="relative bg-white rounded-[20px] border-2 border-[#10B981]/20 shadow-lg overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#10B981] rounded-l-[20px]" />
          <div className="pl-7 pr-5 py-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#10B981]" />
                <span className="text-[12px] font-semibold text-[#10B981] uppercase tracking-wide">Próxima Consulta</span>
              </div>
              <span className="inline-flex items-center px-3 py-1 bg-[#ECFDF5] text-[#059669] rounded-full text-[12px] font-semibold">em 3 dias</span>
            </div>
            <div className="flex items-center gap-4">
              <img src="https://images.unsplash.com/photo-1733685318562-c726472bc1db?w=56" className="w-14 h-14 rounded-full object-cover ring-2 ring-[#10B981]/20 flex-shrink-0" alt="" />
              <div className="flex-1">
                <p className="text-[15px] font-semibold text-[#0F172A] mb-0.5">Dra. Ana Silva</p>
                <p className="text-[12px] text-[#64748B] mb-1.5">Psicóloga Clínica</p>
                <div className="flex items-center gap-3 text-[12px] text-[#475569]">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-[#10B981]" />28 fev 2026</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-[#10B981]" />14:00 – 15:00</span>
                  <span className="flex items-center gap-1"><Video className="w-3 h-3 text-[#10B981]" />Online</span>
                </div>
              </div>
              <div className="flex flex-col gap-2 flex-shrink-0">
                <button className="h-10 px-4 bg-[#10B981] text-white rounded-[12px] text-[13px] font-semibold flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5" />Entrar
                </button>
                <button className="h-10 px-4 bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0] rounded-[12px] text-[12px] font-medium">Reagendar</button>
              </div>
            </div>
          </div>
        </div>
      </Frame>

      {/* Onboarding Step */}
      <Frame
        name="Onboarding — Step Card"
        category="Organismo · Onboarding"
        description="Etapa do wizard de configuração do profissional. Sidebar com progresso + área de conteúdo + navegação inferior."
        wide
        specs={[
          { label: 'Max width', value: '900px' },
          { label: 'Sidebar width', value: '220px' },
          { label: 'Border Radius', value: '28px' },
          { label: 'Progress bar h', value: '6px' },
          { label: 'Step icon', value: '28×28px / rounded-full' },
          { label: 'Nav btn height', value: '44px' },
        ]}
        tokens={[
          { token: '--color-primary', hex: '#10B981', usage: 'Step ativo, progress bar, CTA button' },
          { token: '--color-primary-dark', hex: '#059669', usage: 'Step concluído (ícone check)' },
          { token: '--color-primary-lighter', hex: '#ECFDF5', usage: 'Highlight row no step ativo' },
          { token: '--color-bg-surface', hex: '#F8FAFC', usage: 'Background da sidebar' },
          { token: '--color-border', hex: '#E2E8F0', usage: 'Divisória sidebar, borda do card' },
          { token: '--color-text-muted', hex: '#94A3B8', usage: 'Steps futuros (texto e ícone)' },
          { token: '--color-text-primary', hex: '#0F172A', usage: 'Título do step ativo' },
        ]}
      >
        <div className="bg-white rounded-[24px] border border-[#E2E8F0] overflow-hidden shadow-xl max-w-2xl mx-auto">
          <div className="h-1.5 bg-[#F1F5F9]">
            <div className="h-full bg-[#10B981] w-2/5 transition-all" />
          </div>
          <div className="flex min-h-[240px]">
            <div className="w-[180px] bg-[#F8FAFC] border-r border-[#E2E8F0] p-4 flex flex-col gap-1">
              {[
                { label: 'Boas-vindas', done: true },
                { label: 'Perfil', done: false, active: true },
                { label: 'Disponibilidade', done: false },
                { label: 'Valores', done: false },
                { label: 'Concluído', done: false },
              ].map((step, i) => (
                <div key={i} className={`flex items-center gap-2.5 px-2.5 py-2 rounded-[10px] ${step.active ? 'bg-[#10B981]/10' : ''}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${step.done ? 'bg-[#10B981]' : step.active ? 'bg-[#10B981]' : 'bg-[#E2E8F0]'}`}>
                    {step.done ? <CheckCircle className="w-3.5 h-3.5 text-white" /> : <span className="text-[10px] text-white font-semibold">{i + 1}</span>}
                  </div>
                  <span className={`text-[12px] font-medium ${step.active ? 'text-[#10B981]' : step.done ? 'text-[#059669]' : 'text-[#94A3B8]'}`}>{step.label}</span>
                </div>
              ))}
            </div>
            <div className="flex-1 p-5">
              <h3 className="text-[18px] font-semibold text-[#0F172A] mb-1">Seu Perfil Profissional</h3>
              <p className="text-[13px] text-[#64748B] mb-4">Preencha os dados que serão exibidos aos pacientes.</p>
              <div className="space-y-3">
                <select className="w-full h-11 px-3 bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-[12px] text-[13px] text-[#0F172A]">
                  <option>Psicólogo(a) Clínico(a)</option>
                </select>
                <input readOnly placeholder="Número do CRP/CRM *" className="w-full h-11 px-3 bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-[12px] text-[13px] text-[#94A3B8]" />
              </div>
            </div>
          </div>
          <div className="px-5 py-4 border-t border-[#F1F5F9] flex items-center justify-between">
            <button className="h-10 px-4 text-[#94A3B8] text-[13px] font-medium flex items-center gap-1.5">← Voltar</button>
            <div className="flex gap-1.5">
              {[1,2,3,4,5].map(n => <div key={n} className={`h-1.5 rounded-full ${n === 2 ? 'w-5 bg-[#10B981]' : 'w-2 bg-[#E2E8F0]'}`} />)}
            </div>
            <button className="h-10 px-5 bg-[#10B981] text-white rounded-[12px] text-[13px] font-semibold flex items-center gap-1.5">Próximo →</button>
          </div>
        </div>
      </Frame>

    </div>
  );
}

// ─────────────────────────────────────────────
// FOUNDATIONS TAB
// ─────────────────────────────────────────────
function FoundationsTab() {
  const colorGroups = [
    {
      name: 'Primary — Emerald',
      colors: [
        { token: '--color-primary-lighter', label: 'Emerald 50', hex: '#ECFDF5', usage: 'Tag bg, surface subtil' },
        { token: '--color-primary-light', label: 'Emerald 100', hex: '#D1FAE5', usage: 'Badge success bg, stat badge' },
        { token: '--color-primary-accent', label: 'Emerald 400', hex: '#34D399', usage: 'Gradient accent' },
        { token: '--color-primary', label: 'Emerald 500 ★', hex: '#10B981', usage: 'Cor principal — botões, ícones, borders' },
        { token: '--color-primary-dark', label: 'Emerald 600', hex: '#059669', usage: 'Hover, gradient dark, CTA text' },
      ],
    },
    {
      name: 'Neutral — Slate',
      colors: [
        { token: '--color-white', label: 'White', hex: '#FFFFFF', usage: 'Backgrounds de cards, textos em dark bg' },
        { token: '--color-bg-surface', label: 'Slate 50', hex: '#F8FAFC', usage: 'Surface sutil, input bg' },
        { token: '--color-border-light', label: 'Slate 100', hex: '#F1F5F9', usage: 'Divisórias, hover muito leve' },
        { token: '--color-border', label: 'Slate 200', hex: '#E2E8F0', usage: 'Borda padrão de inputs e cards' },
        { token: '--color-text-placeholder', label: 'Slate 400', hex: '#94A3B8', usage: 'Placeholder, ícones de busca idle' },
        { token: '--color-text-muted', label: 'Slate 500', hex: '#64748B', usage: 'Texto secundário, labels, descrições' },
        { token: '--color-text-secondary', label: 'Slate 600', hex: '#475569', usage: 'Texto terciário, botão secondary' },
        { token: '--color-text-primary', label: 'Slate 900', hex: '#0F172A', usage: 'Títulos e textos principais' },
      ],
    },
    {
      name: 'Semantic',
      colors: [
        { token: '--color-warning-bg', label: 'Amber 100', hex: '#FEF3C7', usage: 'Background badge warning' },
        { token: '--color-warning', label: 'Amber 600', hex: '#D97706', usage: 'Texto badge "Pendente"' },
        { token: '--color-error-bg', label: 'Red 100', hex: '#FEE2E2', usage: 'Background badge error' },
        { token: '--color-error', label: 'Red 500', hex: '#EF4444', usage: 'Texto de erro, borda input error' },
        { token: '--color-info-bg', label: 'Blue 100', hex: '#DBEAFE', usage: 'Background badge info' },
        { token: '--color-info', label: 'Blue 500', hex: '#3B82F6', usage: 'Texto badge info' },
        { token: '--color-star', label: 'Amber 400', hex: '#FBBF24', usage: 'Estrelas de rating' },
      ],
    },
  ];

  const typeScale = [
    { name: 'Heading XL', size: '36px', weight: '600', tracking: '-0.022em', usage: 'Nome do usuário na home' },
    { name: 'Heading L', size: '32px', weight: '600', tracking: '-0.022em', usage: 'Títulos de páginas' },
    { name: 'Heading M', size: '28px', weight: '600', tracking: '-0.022em', usage: 'Heading hero card, onboarding' },
    { name: 'Heading S', size: '24px', weight: '600', tracking: '-0.022em', usage: 'Subtítulos de seções' },
    { name: 'Heading XS', size: '20px', weight: '600', tracking: '-0.04em', usage: 'Títulos de componentes' },
    { name: 'Body L', size: '17px', weight: '600', tracking: '-0.02em', usage: 'Nomes de profissionais' },
    { name: 'Body M', size: '15px', weight: '400 / 600', tracking: '-0.011em', usage: 'Texto principal' },
    { name: 'Body S', size: '14px', weight: '400 / 500', tracking: '-0.011em', usage: 'Labels, inputs, botões' },
    { name: 'Caption', size: '13px', weight: '400', tracking: '-0.005em', usage: 'Especialidades, helpers' },
    { name: 'Micro', size: '11–12px', weight: '600', tracking: '0.06px', usage: 'Tags, badges, labels micro' },
  ];

  const radii = [
    { token: '--radius-sm', value: '8px', usage: 'Tags menores, chips' },
    { token: '--radius-md', value: '10–12px', usage: 'Botões, inputs, badges' },
    { token: '--radius-lg', value: '16px', usage: 'Barra de busca' },
    { token: '--radius-xl', value: '20px', usage: 'Cards principais' },
    { token: '--radius-2xl', value: '24–28px', usage: 'Modal onboarding' },
    { token: '--radius-full', value: '9999px', usage: 'Pills, avatares, toggles' },
  ];

  const spacing = [4,8,12,16,20,24,32,40,48];

  return (
    <div className="space-y-8">
      {/* Colors */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] overflow-hidden shadow-sm">
        <div className="px-6 pt-5 pb-4 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <span className="text-[10px] font-semibold text-[#64748B] uppercase tracking-[0.6px] bg-white px-2 py-0.5 rounded-full border border-[#E2E8F0] mb-2 inline-block">Fundação · Cores</span>
          <h3 className="text-[15px] font-semibold text-[#0F172A]">Paleta de Cores & Tokens</h3>
          <p className="text-[12px] text-[#64748B] mt-0.5">Todos os tokens cromáticos utilizados na aplicação, organizados por grupo semântico.</p>
        </div>
        <div className="p-6 space-y-8">
          {colorGroups.map((group, gi) => (
            <div key={gi}>
              <p className="text-[12px] font-semibold text-[#0F172A] mb-3 uppercase tracking-wide">{group.name}</p>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {group.colors.map((color, ci) => (
                  <div key={ci} className="group">
                    <div
                      className="h-14 rounded-[12px] mb-2 border border-[#E2E8F0] shadow-sm"
                      style={{ backgroundColor: color.hex }}
                    />
                    <p className="text-[11px] font-semibold text-[#0F172A]">{color.label}</p>
                    <code className="text-[10px] font-mono text-[#10B981] block">{color.token}</code>
                    <code className="text-[10px] font-mono text-[#94A3B8] block">{color.hex}</code>
                    <p className="text-[10px] text-[#64748B] leading-tight mt-0.5">{color.usage}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Typography */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] overflow-hidden shadow-sm">
        <div className="px-6 pt-5 pb-4 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <span className="text-[10px] font-semibold text-[#64748B] uppercase tracking-[0.6px] bg-white px-2 py-0.5 rounded-full border border-[#E2E8F0] mb-2 inline-block">Fundação · Tipografia</span>
          <h3 className="text-[15px] font-semibold text-[#0F172A]">Escala Tipográfica — Inter</h3>
          <p className="text-[12px] text-[#64748B] mt-0.5">Família tipográfica única. Espaçamento tracking baseado em múltiplos de -0.011em.</p>
        </div>
        <div className="p-6 divide-y divide-[#F1F5F9]">
          {typeScale.map((t, i) => (
            <div key={i} className="flex items-baseline gap-4 py-3 group hover:bg-[#F8FAFC] -mx-6 px-6 transition-colors">
              <div className="w-44 flex-shrink-0">
                <p className="text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wide">{t.name}</p>
              </div>
              <div className="flex-1">
                <p style={{ fontSize: Math.min(parseInt(t.size), 28), fontWeight: parseInt(t.weight) || 400 }} className="text-[#0F172A] leading-tight">
                  {t.name}
                </p>
              </div>
              <div className="flex gap-4 flex-shrink-0 text-right">
                <div className="text-right">
                  <code className="text-[11px] font-mono text-[#10B981]">{t.size}</code>
                  <p className="text-[10px] text-[#94A3B8]">font-size</p>
                </div>
                <div className="text-right">
                  <code className="text-[11px] font-mono text-[#475569]">{t.weight}</code>
                  <p className="text-[10px] text-[#94A3B8]">weight</p>
                </div>
                <div className="text-right w-32">
                  <p className="text-[10px] text-[#64748B]">{t.usage}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Border Radius + Spacing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Border Radius */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] overflow-hidden shadow-sm">
          <div className="px-5 pt-4 pb-3 bg-[#F8FAFC] border-b border-[#E2E8F0]">
            <span className="text-[10px] font-semibold text-[#64748B] uppercase tracking-[0.6px] bg-white px-2 py-0.5 rounded-full border border-[#E2E8F0] mb-2 inline-block">Fundação · Shape</span>
            <h3 className="text-[14px] font-semibold text-[#0F172A]">Escala de Border Radius</h3>
          </div>
          <div className="p-5 space-y-3">
            {radii.map((r, i) => (
              <div key={i} className="flex items-center gap-4">
                <div
                  className="w-12 h-8 bg-[#10B981]/15 border-2 border-[#10B981] flex-shrink-0"
                  style={{ borderRadius: r.value === '9999px' ? '9999px' : r.value }}
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <code className="text-[11px] font-mono text-[#059669]">{r.token}</code>
                    <code className="text-[11px] font-mono text-[#0F172A] bg-[#F1F5F9] px-1.5 py-0.5 rounded">{r.value}</code>
                  </div>
                  <p className="text-[11px] text-[#64748B] mt-0.5">{r.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Spacing */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] overflow-hidden shadow-sm">
          <div className="px-5 pt-4 pb-3 bg-[#F8FAFC] border-b border-[#E2E8F0]">
            <span className="text-[10px] font-semibold text-[#64748B] uppercase tracking-[0.6px] bg-white px-2 py-0.5 rounded-full border border-[#E2E8F0] mb-2 inline-block">Fundação · Espaçamento</span>
            <h3 className="text-[14px] font-semibold text-[#0F172A]">Escala de Espaçamento</h3>
            <p className="text-[12px] text-[#64748B] mt-0.5">Baseado em múltiplos de 4px.</p>
          </div>
          <div className="p-5 space-y-2">
            {spacing.map((s) => (
              <div key={s} className="flex items-center gap-3">
                <div
                  className="bg-[#10B981] flex-shrink-0 rounded-sm"
                  style={{ width: `${Math.min(s * 3, 192)}px`, height: '16px' }}
                />
                <div className="flex gap-3 items-center">
                  <code className="text-[11px] font-mono text-[#0F172A]">{s}px</code>
                  <code className="text-[10px] font-mono text-[#94A3B8]">= {s / 4}× base</code>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shadows */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] overflow-hidden shadow-sm">
        <div className="px-5 pt-4 pb-3 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <span className="text-[10px] font-semibold text-[#64748B] uppercase tracking-[0.6px] bg-white px-2 py-0.5 rounded-full border border-[#E2E8F0] mb-2 inline-block">Fundação · Elevação</span>
          <h3 className="text-[14px] font-semibold text-[#0F172A]">Escala de Sombras (Elevation)</h3>
        </div>
        <div className="p-5 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'sm', class: 'shadow-sm', css: '0 1px 2px rgba(0,0,0,0.05)', usage: 'Cards sutis, inputs' },
            { name: 'md', class: 'shadow-md', css: '0 4px 6px rgba(0,0,0,0.1)', usage: 'Cards padrão, painéis' },
            { name: 'lg', class: 'shadow-lg', css: '0 10px 15px rgba(0,0,0,0.1)', usage: 'Dropdowns, hero buttons' },
            { name: 'xl', class: 'shadow-xl', css: '0 20px 25px rgba(0,0,0,0.1)', usage: 'Modais, cards hover' },
            { name: 'primary-sm', class: 'shadow-lg', css: 'shadow/[#10B981] 25%', usage: 'Badge Destaque' },
            { name: 'primary-md', class: 'shadow-lg', css: 'shadow/[#10B981] 30%', usage: 'Botão primário hover' },
            { name: '2xl', class: 'shadow-2xl', css: '0 25px 50px rgba(0,0,0,0.25)', usage: 'Onboarding card' },
            { name: 'none', class: 'shadow-none', css: 'none', usage: 'Reset de sombra' },
          ].map((sh, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <div
                className={`w-16 h-12 bg-white rounded-[12px] border border-[#F1F5F9] ${sh.class} ${i === 4 ? 'shadow-[0_10px_15px_0px_rgba(16,185,129,0.25)]' : i === 5 ? 'shadow-[0_10px_15px_0px_rgba(16,185,129,0.3)]' : ''}`}
              />
              <div className="text-center">
                <code className="text-[11px] font-mono text-[#059669]">shadow-{sh.name}</code>
                <p className="text-[10px] text-[#64748B] mt-0.5">{sh.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────
export function DesignKit() {
  const [activeTab, setActiveTab] = useState<KitTab>('atoms');

  const tabs: { id: KitTab; label: string; count: string }[] = [
    { id: 'atoms', label: 'Átomos', count: '7' },
    { id: 'molecules', label: 'Moléculas', count: '6' },
    { id: 'organisms', label: 'Organismos', count: '4' },
    { id: 'foundations', label: 'Fundações', count: '5' },
  ];

  return (
    <div className="space-y-6">
      {/* Section header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-[22px] font-semibold text-[#0F172A] mb-1">Design Kit</h2>
          <p className="text-[14px] text-[#64748B]">
            Biblioteca de componentes organizada por{' '}
            <span className="font-semibold text-[#10B981]">design atômico</span>{' '}
            — com tokens, estados e especificações de cada elemento.
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#ECFDF5] border border-[#A7F3D0] rounded-full">
          <div className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
          <span className="text-[12px] font-semibold text-[#059669]">Tokens alinhados</span>
        </div>
      </div>

      {/* Atomic design tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 h-10 px-4 rounded-[12px] text-[14px] font-semibold transition-all ${
              activeTab === tab.id
                ? 'bg-[#10B981] text-white shadow-lg shadow-[#10B981]/25'
                : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#10B981]/40 hover:text-[#10B981]'
            }`}
          >
            {tab.label}
            <span className={`text-[11px] px-1.5 py-0.5 rounded-full font-semibold ${activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-[#F1F5F9] text-[#94A3B8]'}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Description per tab */}
      <div className="flex items-center gap-3 px-4 py-3 bg-[#F8FAFC] rounded-[12px] border border-[#E2E8F0]">
        <div className="w-1.5 h-8 bg-[#10B981] rounded-full flex-shrink-0" />
        <div>
          {activeTab === 'atoms' && <p className="text-[13px] text-[#475569]"><strong className="text-[#0F172A]">Átomos</strong> — Elementos indivisíveis: botões, inputs, badges, avatares e toggles. São a base de todos os outros componentes.</p>}
          {activeTab === 'molecules' && <p className="text-[13px] text-[#475569]"><strong className="text-[#0F172A]">Moléculas</strong> — Combinação de átomos que formam unidades funcionais: form fields, search bar, nav items e rows de lista.</p>}
          {activeTab === 'organisms' && <p className="text-[13px] text-[#475569]"><strong className="text-[#0F172A]">Organismos</strong> — Seções complexas e autossuficientes: card de profissional, hero CTA, banners e wizards de onboarding.</p>}
          {activeTab === 'foundations' && <p className="text-[13px] text-[#475569]"><strong className="text-[#0F172A]">Fundações</strong> — Primitivos de design: paleta de cores com todos os tokens, escala tipográfica, espaçamento, border-radius e elevação.</p>}
        </div>
      </div>

      {/* Tab content */}
      {activeTab === 'atoms' && <AtomsTab />}
      {activeTab === 'molecules' && <MoleculesTab />}
      {activeTab === 'organisms' && <OrganismsTab />}
      {activeTab === 'foundations' && <FoundationsTab />}
    </div>
  );
}
