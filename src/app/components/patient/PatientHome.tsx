import { useState } from 'react';
import { Star, MapPin } from 'lucide-react';
import svgPaths from '../../../imports/svg-gge93ucjfe';
import imgImagePrimeiraConsulta from 'figma:asset/321214a691bc9c0d3a6fd1fc671fce4f24c731b0.png';
import imgImageDraAnaSilva from 'figma:asset/bf09a53579d6ed88b88b1a1983985948288c8bd2.png';
import imgImageDrCarlosMendes from 'figma:asset/f82b14be2aacff6cfbb9222473e2fe88e0e3e08b.png';
import imgImageDraMariaSantos from 'figma:asset/bdd76fa36d6cf02d57b881b40e33c601b78abbcf.png';
import { User } from '../../types';
import { Button } from '../ui/button';

interface Professional {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  reviews: number;
  photo: string;
  location: string;
  price: number;
  tags: string[];
  available: boolean;
  featured: boolean;
}

interface PatientHomeProps {
  user: User;
  onNavigateToSearch: () => void;
  onNavigateToAppointments: () => void;
  onViewProfile: (professional: Professional) => void;
}

export function PatientHome({ user, onNavigateToSearch, onViewProfile }: PatientHomeProps) {
  const [showHeroCard, setShowHeroCard] = useState(true);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia,';
    if (hour < 18) return 'Boa tarde,';
    return 'Boa noite,';
  };

  const firstName = user.name.split(' ')[0];

  const professionals: Professional[] = [
    {
      id: 1,
      name: 'Dra. Ana Silva',
      specialty: 'Psicóloga Clínica',
      experience: '12 anos de experiência',
      rating: 4.9,
      reviews: 127,
      photo: imgImageDraAnaSilva,
      location: 'São Paulo, SP',
      price: 180,
      tags: ['TCC', 'Ansiedade', 'Depressão'],
      available: true,
      featured: true,
    },
    {
      id: 2,
      name: 'Dr. Carlos Mendes',
      specialty: 'Psiquiatra',
      experience: '15 anos de experiência',
      rating: 5,
      reviews: 203,
      photo: imgImageDrCarlosMendes,
      location: 'Rio de Janeiro, RJ',
      price: 250,
      tags: ['Depressão', 'Burnout'],
      available: true,
      featured: true,
    },
    {
      id: 3,
      name: 'Dra. Maria Santos',
      specialty: 'Psicóloga Clínica',
      experience: '10 anos de experiência',
      rating: 4.9,
      reviews: 156,
      photo: imgImageDraMariaSantos,
      location: 'Belo Horizonte, MG',
      price: 170,
      tags: ['TCC', 'Relacionamentos'],
      available: true,
      featured: false,
    },
  ];

  return (
    <div className="space-y-6">

      {/* ── Welcome Header ── */}
      <div className="flex items-center gap-4">
        <div className="relative flex-shrink-0">
          <img
            src={user.photo}
            alt={user.name}
            className="size-20 rounded-full object-cover shadow-[0px_0px_0px_4px_white,0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]"
          />
          <div className="absolute bottom-0 right-0 size-5 bg-primary border-[2.4px] border-white rounded-full" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.01em]">
            {getGreeting()}
          </p>
          <p className="text-3xl font-semibold text-foreground leading-[36px] tracking-[-0.022em]">
            {firstName} 👋
          </p>
          <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.01em]">
            Como você está se sentindo hoje?
          </p>
        </div>
      </div>

      {/* ── First Consultation Hero Card ── */}
      {showHeroCard && (
        <div className="relative bg-gradient-to-b from-primary-dark via-primary to-primary-light h-[324px] overflow-hidden rounded-2xl shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] w-full">

          {/* Decorative circles */}
          <div className="absolute -right-6 -top-8 size-40 bg-card/10 rounded-full pointer-events-none" />
          <div className="absolute right-24 -bottom-12 size-32 bg-card/10 rounded-full pointer-events-none" />

          {/* Background image with gradient overlay */}
          <div className="absolute inset-0 opacity-70 pointer-events-none">
            <img
              alt=""
              className="absolute inset-0 size-full object-cover max-w-none"
              src={imgImagePrimeiraConsulta}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(0,0,0,0.5)] to-[rgba(0,0,0,0)]" />
          </div>

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-center px-8 py-8">
            {/* "NOVO POR AQUI?" badge */}
            <div className="inline-flex items-center gap-2 h-[30px] px-4 bg-card/20 rounded-full w-fit mb-5">
              <svg className="size-3.5 flex-shrink-0" fill="none" viewBox="0 0 13.9933 13.9933">
                <g clipPath="url(#heroBadgeClip)">
                  <path d={svgPaths.p19eeeb00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
                  <path d="M11.6611 1.74916V4.08137" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
                  <path d="M12.8272 2.91527H10.495" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
                  <path d="M2.33221 9.91191V11.078" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
                  <path d="M2.91527 10.495H1.74916" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
                </g>
                <defs>
                  <clipPath id="heroBadgeClip">
                    <rect fill="white" height="13.9933" width="13.9933" />
                  </clipPath>
                </defs>
              </svg>
              <span className="text-xs font-semibold text-white uppercase tracking-[0.3px]">
                Novo por aqui?
              </span>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-semibold text-white leading-[34px] tracking-[-0.01em] mb-5">
              Faça sua primeira<br />consulta online
            </h2>

            {/* Description */}
            <p className="text-sm text-white/85 leading-[22px] tracking-[-0.01em] max-w-[300px] mb-6">
              Conecte-se com psicólogos e psiquiatras especializados. Sua saúde mental merece cuidado.
            </p>

            {/* CTA Button */}
            <Button
              variant="outline"
              onClick={() => { setShowHeroCard(false); onNavigateToSearch(); }}
              className="h-11 px-6 bg-card border-0 rounded-lg shadow-lg w-fit hover:bg-primary-lightest"
            >
              <span className="text-sm font-semibold text-primary-dark leading-[21px] tracking-[-0.01em]">
                Buscar profissionais
              </span>
              <svg className="size-4 flex-shrink-0" fill="none" viewBox="0 0 15.995 15.995">
                <path d="M3.3323 7.99751H12.6627" stroke="#059669" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33292" />
                <path d={svgPaths.p393bec0} stroke="#059669" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33292" />
              </svg>
            </Button>
          </div>

          {/* Close button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowHeroCard(false)}
            className="absolute right-4 top-4 size-8 bg-card/20 rounded-full hover:bg-card/30"
          >
            <svg className="size-4" fill="none" viewBox="0 0 15.995 15.995">
              <path d={svgPaths.p1f44a140} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33292" />
              <path d={svgPaths.p35d35d80} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33292" />
            </svg>
          </Button>
        </div>
      )}

      {/* ── Search Bar ── */}
      <div className="relative h-[60px]">
        <div className="absolute inset-0 bg-card rounded-xl border border-border shadow-md" />
        {/* Search icon */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 size-5 pointer-events-none">
          <svg className="size-full" fill="none" viewBox="0 0 19.9985 19.9985">
            <path d={svgPaths.p2fb4fe80} stroke="#94A3B8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
            <path d={svgPaths.p31189500} stroke="#94A3B8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          </svg>
        </div>
        <input
          type="text"
          onClick={onNavigateToSearch}
          readOnly
          placeholder="Buscar por especialidade, nome..."
          className="absolute inset-0 bg-transparent pl-14 pr-32 text-sm text-placeholder leading-normal tracking-[-0.01em] focus:outline-none cursor-pointer rounded-xl"
        />
        {/* Buscar button */}
        <Button
          onClick={onNavigateToSearch}
          className="absolute right-3 top-1/2 -translate-y-1/2 h-9 px-4 rounded-md flex items-center gap-1.5"
        >
          <span className="text-sm font-semibold leading-[19.5px] tracking-[-0.005em]">
            Buscar
          </span>
          <svg className="size-3.5 flex-shrink-0" fill="none" viewBox="0 0 13.9933 13.9933">
            <path d={svgPaths.pce2cb80} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
          </svg>
        </Button>
      </div>

      {/* ── Profissionais em Evidência ── */}
      <div className="space-y-4">
        {/* Section header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg className="size-5 flex-shrink-0" fill="none" viewBox="0 0 19.9985 19.9985">
              <g clipPath="url(#sparklesHeader)">
                <path d={svgPaths.p14654e00} stroke="#10B981" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
                <path d="M16.6654 2.49981V5.8329" stroke="#10B981" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
                <path d="M18.332 4.16635H14.9989" stroke="#10B981" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
                <path d="M3.33308 14.1656V15.8321" stroke="#10B981" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
                <path d="M4.16635 14.9989H2.49981" stroke="#10B981" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
              </g>
              <defs>
                <clipPath id="sparklesHeader">
                  <rect fill="white" height="19.9985" width="19.9985" />
                </clipPath>
              </defs>
            </svg>
            <span className="text-xl font-semibold text-foreground leading-[28px] tracking-[-0.04em]">
              Profissionais em Evidência
            </span>
          </div>
          <Button
            variant="ghost"
            onClick={onNavigateToSearch}
            className="flex items-center gap-1.5 hover:opacity-80 px-0"
          >
            <span className="text-sm font-semibold text-primary leading-[19.5px] tracking-[-0.005em]">
              Ver todos
            </span>
            <svg className="size-4 flex-shrink-0" fill="none" viewBox="0 0 15.995 15.995">
              <path d={svgPaths.p33110a60} stroke="#10B981" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33292" />
            </svg>
          </Button>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {professionals.map((pro) => (
            <div
              key={pro.id}
              className="relative bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => onViewProfile(pro)}
            >
              {/* Destaque badge */}
              {pro.featured && (
                <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 px-2.5 h-[28px] bg-primary rounded-full shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)]">
                  <svg className="size-3 flex-shrink-0" fill="none" viewBox="0 0 11.9915 11.9915">
                    <g clipPath={`url(#destaqueClip-${pro.id})`}>
                      <path d={svgPaths.p37e8f580} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
                      <path d="M9.99295 1.49894V3.49753" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
                      <path d="M10.9922 2.49824H8.99366" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
                      <path d="M1.99859 8.49401V9.49331" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
                      <path d="M2.49824 8.99366H1.49894" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
                    </g>
                    <defs>
                      <clipPath id={`destaqueClip-${pro.id}`}>
                        <rect fill="white" height="11.9915" width="11.9915" />
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="text-xs font-semibold text-white leading-[16.5px] tracking-[0.0645px]">
                    Destaque
                  </span>
                </div>
              )}

              {/* Card top content */}
              <div className="p-6">
                {/* Avatar + name/specialty/rating */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative flex-shrink-0">
                    <img
                      src={pro.photo}
                      alt={pro.name}
                      className="size-16 rounded-full object-cover shadow-[0px_0px_0px_4px_#f1f5f9,0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]"
                    />
                    {pro.available && (
                      <div className="absolute bottom-0 right-0 size-5 bg-primary border-[2.4px] border-white rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 pt-1">
                    <p className="text-sm font-semibold text-foreground leading-[22px] tracking-[-0.03em] mb-1">
                      {pro.name}
                    </p>
                    <p className="text-sm text-muted-foreground leading-[18px] tracking-[-0.005em] mb-2">
                      {pro.specialty}
                    </p>
                    <div className="flex items-center gap-1">
                      <Star className="size-3.5 text-rating fill-rating" />
                      <span className="text-sm font-semibold text-foreground leading-[19.5px] tracking-[-0.005em]">
                        {pro.rating}
                      </span>
                      <span className="text-xs text-muted-foreground leading-[18px]">
                        ({pro.reviews})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Experience badge */}
                <div className="mb-3">
                  <span className="inline-flex items-center h-[28px] px-2.5 bg-primary-lighter rounded-full text-xs font-semibold text-primary leading-[16.5px] tracking-[0.06px]">
                    {pro.experience}
                  </span>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 bg-background rounded-md px-3 h-[30px] mb-3">
                  <MapPin className="size-3.5 text-primary flex-shrink-0" />
                  <span className="text-xs text-foreground-secondary leading-[18px]">
                    {pro.location}
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {pro.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center h-[24px] px-2.5 bg-primary-lightest rounded-lg text-xs font-semibold text-primary leading-[16.5px] tracking-[0.06px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Price + CTA row */}
              <div className="flex items-center justify-between px-6 py-4 border-t border-secondary">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase leading-[15px] tracking-[0.37px] mb-0.5">
                    A partir de
                  </p>
                  <p className="text-lg font-bold text-foreground leading-[27px] tracking-[-0.02em]">
                    R$ {pro.price}
                  </p>
                </div>
                <Button
                  onClick={(e) => { e.stopPropagation(); onViewProfile(pro); }}
                  className="h-10 px-5"
                >
                  Ver Perfil
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
