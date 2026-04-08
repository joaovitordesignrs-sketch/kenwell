import { FileCode, Palette, Type, Layout, Box } from 'lucide-react';

export function DesignTokens() {
  const spacingTokens = [
    { token: 'space-0', value: '0px', function: 'Zero spacing - Elementos colados, sem espaço' },
    { token: 'space-1', value: '4px', function: 'Espaçamento mínimo - Espaços muito pequenos entre elementos próximos' },
    { token: 'space-2', value: '8px', function: 'Espaçamento pequeno - Padding interno de badges, gaps mínimos' },
    { token: 'space-3', value: '12px', function: 'Espaçamento médio-pequeno - Padding de botões pequenos, gaps entre ícones e texto' },
    { token: 'space-4', value: '16px', function: 'Espaçamento médio - Padding padrão de cards, gaps entre elementos relacionados' },
    { token: 'space-5', value: '20px', function: 'Espaçamento médio-grande - Padding de containers, espaçamento entre seções próximas' },
    { token: 'space-6', value: '24px', function: 'Espaçamento grande - Padding de modais, espaçamento entre seções' },
    { token: 'space-8', value: '32px', function: 'Espaçamento extra-grande - Margens entre módulos principais, padding de páginas' },
    { token: 'space-10', value: '40px', function: 'Espaçamento muito grande - Separação de blocos principais, margens de página' },
    { token: 'space-12', value: '48px', function: 'Espaçamento máximo - Separação de seções principais, espaçamentos hero' },
    { token: 'space-16', value: '64px', function: 'Espaçamento hero - Grandes separações visuais, margens de topo de página' },
  ];

  const colorTokens = [
    // Primary (Verde Saúde - Emerald)
    { token: 'color-primary', value: '#10B981', function: 'Cor primária - EXCLUSIVO para botões principais, CTAs, ações primárias críticas' },
    { token: 'color-primary-dark', value: '#059669', function: 'Variação escura do primary - Hover states de botões principais' },
    { token: 'color-primary-light', value: '#34D399', function: 'Variação clara do primary - Elementos destacados suaves' },
    { token: 'color-primary-lighter', value: '#D1FAE5', function: 'Variação muito clara do primary - Backgrounds de sucesso, notificações positivas' },
    { token: 'color-primary-lightest', value: '#ECFDF5', function: 'Variação extremamente clara do primary - Hover de cards, áreas sutis' },
    
    // Text (Slate - Neutro e Profissional)
    { token: 'color-text-primary', value: '#0F172A', function: 'Texto principal - Títulos, headings, alta hierarquia' },
    { token: 'color-text-secondary', value: '#475569', function: 'Texto secundário - Parágrafos, descrições, body text' },
    { token: 'color-text-tertiary', value: '#64748B', function: 'Texto terciário - Labels, captions, textos auxiliares' },
    { token: 'color-text-placeholder', value: '#94A3B8', function: 'Texto placeholder - Placeholders de inputs, estados disabled' },
    { token: 'color-text-muted', value: '#CBD5E1', function: 'Texto muito sutil - Textos decorativos, separadores textuais' },
    
    // Backgrounds (Slate - Limpo e Minimalista)
    { token: 'color-bg-primary', value: '#FFFFFF', function: 'Background principal - Cards, modais, containers principais' },
    { token: 'color-bg-secondary', value: '#F8FAFC', function: 'Background secundário - Background da página, áreas secundárias' },
    { token: 'color-bg-tertiary', value: '#F1F5F9', function: 'Background terciário - Inputs, áreas desabilitadas, separadores' },
    { token: 'color-bg-quaternary', value: '#E2E8F0', function: 'Background quaternário - Bordas internas, divisores sólidos' },
    
    // Borders (Slate - Sutis)
    { token: 'color-border-default', value: '#E2E8F0', function: 'Borda padrão - Bordas de cards, inputs, divisores visuais' },
    { token: 'color-border-light', value: '#F1F5F9', function: 'Borda clara - Divisores sutis, separadores leves' },
    { token: 'color-border-dark', value: '#CBD5E1', function: 'Borda escura - Bordas enfatizadas, elementos com foco' },
    
    // Semantic - Success (Verde)
    { token: 'color-success', value: '#10B981', function: 'Sucesso - Status positivos, confirmações, indicadores de disponibilidade' },
    { token: 'color-success-light', value: '#D1FAE5', function: 'Background de sucesso - Backgrounds de alertas e notificações positivas' },
    { token: 'color-success-dark', value: '#059669', function: 'Sucesso escuro - Textos em backgrounds claros de sucesso' },
    
    // Semantic - Info (Azul Calmo)
    { token: 'color-info', value: '#3B82F6', function: 'Informação - Badges informativos, alertas neutros, indicadores' },
    { token: 'color-info-light', value: '#DBEAFE', function: 'Background de informação - Backgrounds de alertas informativos' },
    { token: 'color-info-dark', value: '#1D4ED8', function: 'Informação escura - Textos em backgrounds claros de info' },
    
    // Semantic - Warning (Âmbar)
    { token: 'color-warning', value: '#F59E0B', function: 'Aviso - Alertas de atenção, avisos importantes' },
    { token: 'color-warning-light', value: '#FEF3C7', function: 'Background de aviso - Backgrounds de alertas de atenção' },
    { token: 'color-warning-dark', value: '#D97706', function: 'Aviso escuro - Textos em backgrounds claros de warning' },
    
    // Semantic - Error (Vermelho)
    { token: 'color-error', value: '#EF4444', function: 'Erro - Mensagens de erro, validações falhas, ações destrutivas' },
    { token: 'color-error-light', value: '#FEE2E2', function: 'Background de erro - Backgrounds de alertas de erro' },
    { token: 'color-error-dark', value: '#DC2626', function: 'Erro escuro - Textos em backgrounds claros de erro' },
    
    // Special
    { token: 'color-rating-star', value: '#FBBF24', function: 'Estrela de avaliação - Ícones de estrelas em sistemas de rating' },
    { token: 'color-online', value: '#10B981', function: 'Status online - Indicadores de disponibilidade' },
    { token: 'color-featured', value: '#34D399', function: 'Destaque - Badges de destaque, elementos premium' },
  ];

  const typographyTokens = [
    { token: 'font-family-primary', value: 'Inter, system-ui, sans-serif', function: 'Família tipográfica principal - Toda a interface' },
    { token: 'font-size-xs', value: '11px', function: 'Texto extra pequeno - Captions, timestamps, metadados' },
    { token: 'font-size-sm', value: '12px', function: 'Texto pequeno - Labels, badges, textos secundários' },
    { token: 'font-size-base', value: '13px', function: 'Texto base - Body text padrão, parágrafos' },
    { token: 'font-size-md', value: '14px', function: 'Texto médio - Botões, inputs, textos importantes' },
    { token: 'font-size-lg', value: '16px', function: 'Texto grande - Subtítulos, destaques' },
    { token: 'font-size-xl', value: '18px', function: 'Texto extra grande - Títulos de seção' },
    { token: 'font-size-2xl', value: '24px', function: 'Texto 2XL - Títulos principais de páginas' },
    { token: 'font-size-3xl', value: '32px', function: 'Texto 3XL - Hero titles, títulos de destaque' },
  ];

  const shadowTokens = [
    { token: 'shadow-sm', value: '0 1px 2px 0 rgba(0, 0, 0, 0.05)', function: 'Sombra pequena - Elementos sutis, separações leves' },
    { token: 'shadow-md', value: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', function: 'Sombra média - Cards padrão, dropdowns' },
    { token: 'shadow-lg', value: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', function: 'Sombra grande - Cards elevados, modais, popovers' },
    { token: 'shadow-xl', value: '0 20px 25px -5px rgba(0, 0, 0, 0.1)', function: 'Sombra extra grande - Elementos flutuantes importantes' },
    { token: 'shadow-primary', value: '0 10px 15px -3px rgba(16, 185, 129, 0.3)', function: 'Sombra colorida primária (verde) - Hover de botões principais' },
  ];

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Header */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#10B981] rounded-[12px] flex items-center justify-center">
            <FileCode className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-[24px] font-semibold text-[#0F172A]">
              Design Tokens - Sistema de Cores Reset
            </h2>
            <p className="text-[13px] text-[#64748B]">
              Sistema redesenhado focado em saúde mental com verde como cor primária
            </p>
          </div>
        </div>
      </div>

      {/* Spacing Table */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] overflow-hidden shadow-lg">
        <div className="bg-[#F8FAFC] px-6 py-4 border-b border-[#E2E8F0]">
          <h3 className="text-[16px] font-semibold text-[#0F172A]">Sistema de Espaçamento</h3>
          <p className="text-[12px] text-[#64748B] mt-1">Múltiplos de 4px (Material Design System)</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                <th className="px-6 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider w-[25%]">
                  Token Name
                </th>
                <th className="px-6 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider w-[15%]">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider w-[60%]">
                  Function
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {spacingTokens.map((item, index) => (
                <tr key={index} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-6 py-3">
                    <code className="px-2 py-1 bg-[#F1F5F9] text-[#10B981] rounded text-[12px] font-mono">
                      {item.token}
                    </code>
                  </td>
                  <td className="px-6 py-3">
                    <span className="text-[13px] font-medium text-[#0F172A]">{item.value}</span>
                  </td>
                  <td className="px-6 py-3">
                    <span className="text-[13px] text-[#475569]">{item.function}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Colors Table */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] overflow-hidden shadow-lg">
        <div className="bg-[#F8FAFC] px-6 py-4 border-b border-[#E2E8F0]">
          <h3 className="text-[16px] font-semibold text-[#0F172A]">Sistema de Cores</h3>
          <p className="text-[12px] text-[#64748B] mt-1">Paleta focada em saúde mental e bem-estar</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                <th className="px-6 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider w-[20%]">
                  Token Name
                </th>
                <th className="px-6 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider w-[10%]">
                  Preview
                </th>
                <th className="px-6 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider w-[15%]">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider w-[55%]">
                  Function
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {colorTokens.map((item, index) => (
                <tr key={index} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-6 py-3">
                    <code className="px-2 py-1 bg-[#F1F5F9] text-[#10B981] rounded text-[12px] font-mono">
                      {item.token}
                    </code>
                  </td>
                  <td className="px-6 py-3">
                    <div
                      className="w-10 h-10 rounded-lg shadow-sm border border-[#E2E8F0]"
                      style={{ backgroundColor: item.value }}
                    />
                  </td>
                  <td className="px-6 py-3">
                    <span className="text-[13px] font-mono text-[#0F172A]">{item.value}</span>
                  </td>
                  <td className="px-6 py-3">
                    <span className="text-[13px] text-[#475569]">{item.function}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Typography Table */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] overflow-hidden shadow-lg">
        <div className="bg-[#F8FAFC] px-6 py-4 border-b border-[#E2E8F0]">
          <h3 className="text-[16px] font-semibold text-[#0F172A]">Sistema Tipográfico</h3>
          <p className="text-[12px] text-[#64748B] mt-1">Hierarquia de texto e fontes</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                <th className="px-6 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider w-[25%]">
                  Token Name
                </th>
                <th className="px-6 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider w-[15%]">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider w-[60%]">
                  Function
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {typographyTokens.map((item, index) => (
                <tr key={index} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-6 py-3">
                    <code className="px-2 py-1 bg-[#F1F5F9] text-[#10B981] rounded text-[12px] font-mono">
                      {item.token}
                    </code>
                  </td>
                  <td className="px-6 py-3">
                    <span className="text-[13px] font-medium text-[#0F172A]">{item.value}</span>
                  </td>
                  <td className="px-6 py-3">
                    <span className="text-[13px] text-[#475569]">{item.function}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Shadows Table */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] overflow-hidden shadow-lg">
        <div className="bg-[#F8FAFC] px-6 py-4 border-b border-[#E2E8F0]">
          <h3 className="text-[16px] font-semibold text-[#0F172A]">Sistema de Sombras</h3>
          <p className="text-[12px] text-[#64748B] mt-1">Elevação e profundidade</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                <th className="px-6 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider w-[25%]">
                  Token Name
                </th>
                <th className="px-6 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider w-[15%]">
                  Preview
                </th>
                <th className="px-6 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider w-[60%]">
                  Function
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {shadowTokens.map((item, index) => (
                <tr key={index} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-6 py-3">
                    <code className="px-2 py-1 bg-[#F1F5F9] text-[#10B981] rounded text-[12px] font-mono">
                      {item.token}
                    </code>
                  </td>
                  <td className="px-6 py-3">
                    <div
                      className="w-16 h-12 bg-white rounded-lg"
                      style={{ boxShadow: item.value }}
                    />
                  </td>
                  <td className="px-6 py-3">
                    <span className="text-[13px] text-[#475569]">{item.function}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Color Palette Preview */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-lg">
        <h3 className="text-[16px] font-semibold text-[#0F172A] mb-4">Preview da Paleta</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Primary */}
          <div className="space-y-2">
            <p className="text-[12px] font-medium text-[#64748B] uppercase tracking-wide">Primary</p>
            <div className="h-20 bg-[#10B981] rounded-lg shadow-sm flex items-center justify-center">
              <span className="text-white text-[12px] font-mono">#10B981</span>
            </div>
          </div>
          {/* Success */}
          <div className="space-y-2">
            <p className="text-[12px] font-medium text-[#64748B] uppercase tracking-wide">Success</p>
            <div className="h-20 bg-[#10B981] rounded-lg shadow-sm flex items-center justify-center">
              <span className="text-white text-[12px] font-mono">#10B981</span>
            </div>
          </div>
          {/* Warning */}
          <div className="space-y-2">
            <p className="text-[12px] font-medium text-[#64748B] uppercase tracking-wide">Warning</p>
            <div className="h-20 bg-[#F59E0B] rounded-lg shadow-sm flex items-center justify-center">
              <span className="text-white text-[12px] font-mono">#F59E0B</span>
            </div>
          </div>
          {/* Error */}
          <div className="space-y-2">
            <p className="text-[12px] font-medium text-[#64748B] uppercase tracking-wide">Error</p>
            <div className="h-20 bg-[#EF4444] rounded-lg shadow-sm flex items-center justify-center">
              <span className="text-white text-[12px] font-mono">#EF4444</span>
            </div>
          </div>
        </div>
      </div>

      {/* Guidelines */}
      <div className="bg-[#ECFDF5] rounded-[20px] border border-[#D1FAE5] p-6">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-[#10B981] rounded-lg flex items-center justify-center flex-shrink-0">
            <Palette className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-[16px] font-semibold text-[#0F172A] mb-2">
              Diretrizes de Uso
            </h3>
            <ul className="space-y-2 text-[13px] text-[#475569]">
              <li className="flex items-start gap-2">
                <span className="text-[#10B981] mt-1">•</span>
                <span>Verde (#10B981) é EXCLUSIVO para botões primários e CTAs críticos</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#10B981] mt-1">•</span>
                <span>Use Slate (cinzas) para 90% da interface - cria calma e foco</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#10B981] mt-1">•</span>
                <span>Mantenha alto contraste entre texto e background (WCAG AA)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#10B981] mt-1">•</span>
                <span>Evite usar muitas cores simultaneamente - minimalismo é chave</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
