# Kenwell Design System — Style Guide

Este documento e a fonte de verdade para padronizacao visual do prototipo Kenwell.
Toda alteracao de UI deve seguir estas regras. Nao use valores hardcoded — use tokens.

---

## 1. Cores (Color Tokens)

### Regra principal
**NUNCA** use hex codes diretamente em `className`. Use tokens semanticos do Tailwind.

### Mapeamento de cores

| Hex | Token Tailwind | Uso |
|---|---|---|
| `#10B981` | `primary` | Botoes principais, CTAs, accent |
| `#FFFFFF` | `primary-foreground` | Texto sobre primary |
| `#F1F5F9` | `secondary` | Backgrounds secundarios, areas inativas |
| `#0F172A` | `secondary-foreground` / `foreground` | Texto principal, titulos |
| `#F1F5F9` | `muted` | Backgrounds terciarios, inputs desabilitados |
| `#64748B` | `muted-foreground` | Texto terciario, labels, captions |
| `#EF4444` | `destructive` | Erros, acoes destrutivas, cancelamentos |
| `#FFFFFF` | `destructive-foreground` | Texto sobre destructive |
| `#E2E8F0` | `border` | Bordas de cards, inputs, divisores |
| `#F8FAFC` | `background` | Background da pagina |
| `#FFFFFF` | `card` | Background de cards e modais |
| `#0F172A` | `card-foreground` | Texto dentro de cards |
| `#10B981` | `ring` | Focus ring |

### Cores semanticas estendidas (adicionadas ao theme.css)

| Hex | Token CSS | Classe Tailwind | Uso |
|---|---|---|---|
| `#059669` | `--primary-dark` | `primary-dark` | Hover de botoes primarios |
| `#34D399` | `--primary-light` | `primary-light` | Destaques suaves |
| `#D1FAE5` | `--primary-lighter` | `primary-lighter` | Backgrounds de sucesso, badges positivos |
| `#ECFDF5` | `--primary-lightest` | `primary-lightest` | Hover de cards, areas sutis |
| `#A7F3D0` | `--primary-border` | `primary-border` | Bordas verdes em alertas de sucesso |
| `#065F46` | `--primary-darkest` | `primary-darkest` | Texto verde sobre bg claro |
| `#475569` | `--foreground-secondary` | `foreground-secondary` | Paragrafos, body text |
| `#94A3B8` | `--placeholder` | `placeholder` | Placeholders, textos disabled |
| `#CBD5E1` | `--muted-text` | `muted-text` | Textos decorativos, separadores |
| `#3B82F6` | `--info` | `info` | Badges informativos, alertas neutros |
| `#DBEAFE` | `--info-light` | `info-light` | Background de alertas informativos |
| `#1D4ED8` | `--info-dark` | `info-dark` | Texto informativo sobre bg claro |
| `#F59E0B` | `--warning` | `warning` | Alertas de atencao |
| `#FEF3C7` | `--warning-light` | `warning-light` | Background de avisos |
| `#D97706` | `--warning-dark` | `warning-dark` | Texto de aviso sobre bg claro |
| `#FEE2E2` | `--destructive-light` | `destructive-light` | Background de erros |
| `#DC2626` | `--destructive-dark` | `destructive-dark` | Texto de erro sobre bg claro |
| `#FBBF24` | `--rating` | `rating` | Estrelas de avaliacao |
| `#C026D3` | `--purple` | `purple` | Destaques especiais |
| `#FAE8FF` | `--purple-light` | `purple-light` | Background de destaques especiais |
| `#6366F1` | `--indigo` | `indigo` | Badges de sessao em andamento |
| `#EEF2FF` | `--indigo-light` | `indigo-light` | Background de badges indigo |

### Exemplos de uso correto

```tsx
// ERRADO
<div className="bg-[#10B981] text-[#FFFFFF]">
<span className="text-[#64748B]">
<div className="border-[#E2E8F0]">

// CORRETO
<div className="bg-primary text-primary-foreground">
<span className="text-muted-foreground">
<div className="border-border">

// ERRADO — cores semanticas
<div className="bg-[#ECFDF5] text-[#059669]">
<span className="bg-[#FEE2E2] text-[#EF4444]">

// CORRETO
<div className="bg-primary-lightest text-primary-dark">
<span className="bg-destructive-light text-destructive">
```

---

## 2. Tipografia (Font Size Tokens)

### Regra
**NUNCA** use `text-[Npx]`. Use classes Tailwind padrao.

### Mapeamento

| Valor hardcoded | Classe Tailwind | Uso |
|---|---|---|
| `text-[11px]`, `text-[10px]` | `text-xs` | Captions, timestamps, metadados |
| `text-[12px]` | `text-xs` | Labels, badges, textos secundarios |
| `text-[13px]` | `text-sm` | Body text, paragrafos |
| `text-[14px]`, `text-[15px]` | `text-sm` | Botoes, inputs, textos importantes |
| `text-[16px]` | `text-base` | Subtitulos, destaques |
| `text-[17px]`, `text-[18px]` | `text-lg` | Titulos de secao |
| `text-[20px]`, `text-[22px]` | `text-xl` | Titulos secundarios |
| `text-[24px]`, `text-[26px]` | `text-2xl` | Titulos principais |
| `text-[28px]`, `text-[32px]` | `text-3xl` | Hero titles |
| `text-[36px]` | `text-4xl` | Titulos de destaque maximo |

### Font weights

Usar apenas:
- `font-normal` (400) — body text
- `font-medium` (500) — labels, botoes, subtitulos
- `font-semibold` (600) — titulos, headings
- `font-bold` (700) — destaques especiais (raro)

---

## 3. Espacamento (Spacing Tokens)

### Regra
Use a escala padrao do Tailwind. **NUNCA** use `p-[Npx]`, `m-[Npx]`, `gap-[Npx]`, `h-[Npx]`, `w-[Npx]`.

### Escala de referencia

| Token | Valor | Uso |
|---|---|---|
| `0` | 0px | Zero spacing |
| `1` | 4px | Espacamento minimo |
| `2` | 8px | Padding de badges, gaps minimos |
| `3` | 12px | Padding de botoes pequenos |
| `4` | 16px | Padding padrao de cards |
| `5` | 20px | Padding de containers |
| `6` | 24px | Padding de modais, entre secoes |
| `8` | 32px | Margens entre modulos |
| `10` | 40px | Separacao de blocos |
| `12` | 48px | Separacao de secoes principais |
| `16` | 64px | Espacamentos hero |

### Mapeamento de valores arbitrarios comuns

| Hardcoded | Classe correta |
|---|---|
| `h-[44px]` | `h-11` |
| `h-[30px]` | `h-8` |
| `w-[88px]` | `w-22` |
| `size-20` | `size-20` (ok) |

---

## 4. Border Radius (Radius Tokens)

### Regra
**NUNCA** use `rounded-[Npx]`. Use tokens semanticos.

### Mapeamento

| Hardcoded | Classe correta | Valor real |
|---|---|---|
| `rounded-[6px]` | `rounded-sm` | 8px (calc radius - 4px) |
| `rounded-[8px]` | `rounded-sm` | 8px |
| `rounded-[10px]` | `rounded-md` | 10px (calc radius - 2px) |
| `rounded-[12px]` | `rounded-lg` | 12px (radius) |
| `rounded-[16px]` | `rounded-xl` | 16px (calc radius + 4px) |
| `rounded-[20px]` | `rounded-2xl` | 20px (calc radius + 8px) |
| `rounded-[28px]` | `rounded-3xl` | 28px (calc radius + 16px) |
| `rounded-full` | `rounded-full` | 9999px (ok) |

---

## 5. Sombras (Shadow Tokens)

### Usar apenas

| Classe | Uso |
|---|---|
| `shadow-sm` | Elementos sutis, separacoes leves |
| `shadow-md` | Cards padrao, dropdowns |
| `shadow-lg` | Cards elevados, modais, popovers |
| `shadow-xl` | Elementos flutuantes importantes |

**NUNCA** use `shadow-[...]` com valores custom ou `box-shadow` inline (exceto `shadow-primary/N` para hover de botoes).

---

## 6. Componentes Raiz (Root Components)

### Regra principal
Todo elemento de UI deve derivar dos componentes raiz em `src/app/components/ui/`.
**NUNCA** use HTML nativo quando existe um componente raiz equivalente.

### Mapeamento obrigatorio

| Elemento nativo | Componente raiz | Import |
|---|---|---|
| `<button>` | `<Button>` | `from '../ui/button'` ou `from './ui/button'` |
| `<input>` | `<Input>` | `from '../ui/input'` |
| `<div>` como card | `<Card>`, `<CardHeader>`, `<CardContent>`, `<CardFooter>` | `from '../ui/card'` |
| `<span>` como badge | `<Badge>` | `from '../ui/badge'` |
| `<label>` | `<Label>` | `from '../ui/label'` |
| `<select>` | `<Select>` | `from '../ui/select'` |
| `<textarea>` | `<Textarea>` | `from '../ui/textarea'` |
| `<input type="checkbox">` | `<Checkbox>` | `from '../ui/checkbox'` |
| `<input type="radio">` | `<RadioGroup>` | `from '../ui/radio-group'` |
| toggle switch | `<Switch>` | `from '../ui/switch'` |
| tabs | `<Tabs>`, `<TabsList>`, `<TabsTrigger>`, `<TabsContent>` | `from '../ui/tabs'` |

### Variantes de Button

```tsx
// Primario (CTA principal)
<Button>Agendar</Button>

// Secundario
<Button variant="secondary">Cancelar</Button>

// Outline
<Button variant="outline">Ver detalhes</Button>

// Ghost (navegacao, icones)
<Button variant="ghost">Menu item</Button>

// Destructive (acoes perigosas)
<Button variant="destructive">Excluir</Button>

// Link
<Button variant="link">Saiba mais</Button>

// Tamanhos
<Button size="sm">Pequeno</Button>
<Button size="default">Padrao</Button>
<Button size="lg">Grande</Button>
<Button size="icon"><Icon /></Button>
```

### Variantes de Badge

```tsx
<Badge>Default (primary)</Badge>
<Badge variant="secondary">Secundario</Badge>
<Badge variant="destructive">Erro</Badge>
<Badge variant="outline">Outline</Badge>
```

### Estrutura de Card

```tsx
<Card>
  <CardHeader>
    <CardTitle>Titulo</CardTitle>
    <CardDescription>Descricao</CardDescription>
  </CardHeader>
  <CardContent>
    {/* conteudo */}
  </CardContent>
  <CardFooter>
    {/* acoes */}
  </CardFooter>
</Card>
```

---

## 7. Gradientes

### Permitidos (usando tokens)

```tsx
// Gradiente primario (CTAs hero, banners)
className="bg-gradient-to-r from-primary to-primary-dark"

// Gradiente de background sutil
className="bg-gradient-to-br from-primary-lightest via-background to-background"

// Overlay escuro (sobre imagens)
className="bg-gradient-to-t from-black/50 to-transparent"
```

---

## 8. Estados interativos

### Hover
- Botoes primarios: `hover:bg-primary-dark`
- Botoes secundarios: `hover:bg-secondary/80`
- Cards: `hover:border-primary/50` ou `hover:shadow-md`
- Links: `hover:text-primary-dark`

### Focus
- Inputs: `focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]`
- Botoes: herdam do componente Button (nao customizar)

### Disabled
- `disabled:opacity-50 disabled:pointer-events-none`

---

## 9. Regras gerais

1. **Verde (#10B981 / primary)** e EXCLUSIVO para botoes primarios e CTAs criticos
2. Use **Slate (cinzas)** para 90% da interface
3. Mantenha alto contraste texto/background (WCAG AA)
4. Evite muitas cores simultaneamente — minimalismo e chave
5. Cada componente de UI deve sair de um componente raiz em `ui/`
6. Nao crie `<div>` com estilos de card — use `<Card>`
7. Nao crie `<button>` com estilos manuais — use `<Button>`
8. Nao crie `<input>` com estilos manuais — use `<Input>`
