import { useState } from 'react';
import { Search, Filter, Star, MapPin, Sparkles, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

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

interface SearchProfessionalsProps {
  onViewProfile: (professional: Professional) => void;
}

export function SearchProfessionals({ onViewProfile }: SearchProfessionalsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);

  const specialties = [
    { id: 'psychology', label: 'Psicologia' },
    { id: 'psychiatry', label: 'Psiquiatria' },
    { id: 'therapy', label: 'Terapia' },
    { id: 'clinical', label: 'Psicologia Clínica' },
  ];

  const professionals = [
    {
      id: 1,
      name: 'Dra. Ana Silva',
      specialty: 'Psicóloga Clínica',
      experience: '12 anos',
      rating: 4.9,
      reviews: 127,
      photo: 'https://images.unsplash.com/photo-1733685318562-c726472bc1db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      location: 'São Paulo, SP',
      price: 180,
      tags: ['TCC', 'Ansiedade', 'Depressão'],
      available: true,
      featured: true,
    },
    {
      id: 2,
      name: 'Dr. Carlos Mendes',
      specialty: 'Psicólogo',
      experience: '8 anos',
      rating: 4.8,
      reviews: 89,
      photo: 'https://images.unsplash.com/photo-1771050889377-b68415885c64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      location: 'Rio de Janeiro, RJ',
      price: 200,
      tags: ['Psicanálise', 'Relacionamentos'],
      available: true,
      featured: false,
    },
    {
      id: 3,
      name: 'Dra. Maria Santos',
      specialty: 'Psicóloga Clínica',
      experience: '10 anos',
      rating: 4.9,
      reviews: 156,
      photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      location: 'Belo Horizonte, MG',
      price: 170,
      tags: ['TCC', 'Ansiedade'],
      available: true,
      featured: false,
    },
    {
      id: 4,
      name: 'Dr. Pedro Lima',
      specialty: 'Psiquiatra',
      experience: '15 anos',
      rating: 5.0,
      reviews: 203,
      photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      location: 'Curitiba, PR',
      price: 250,
      tags: ['Depressão', 'Burnout'],
      available: false,
      featured: true,
    },
    {
      id: 5,
      name: 'Dra. Julia Costa',
      specialty: 'Terapeuta',
      experience: '8 anos',
      rating: 4.8,
      reviews: 92,
      photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      location: 'Porto Alegre, RS',
      price: 190,
      tags: ['Relacionamentos', 'Autoestima'],
      available: true,
      featured: false,
    },
    {
      id: 6,
      name: 'Dr. Roberto Alves',
      specialty: 'Psicólogo',
      experience: '20 anos',
      rating: 4.9,
      reviews: 245,
      photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      location: 'Salvador, BA',
      price: 220,
      tags: ['Gestalt', 'Autocuidado'],
      available: true,
      featured: false,
    },
  ];

  // Toggle specialty selection
  const toggleSpecialty = (specialtyId: string) => {
    setSelectedSpecialties((prev) => {
      if (prev.includes(specialtyId)) {
        return prev.filter((id) => id !== specialtyId);
      } else {
        return [...prev, specialtyId];
      }
    });
  };

  // Clear all filters
  const clearAllFilters = () => {
    setSelectedSpecialties([]);
  };

  // Filter professionals based on search and selected specialties
  const filteredProfessionals = professionals.filter((professional) => {
    const matchesSearch = searchQuery === '' ||
      professional.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      professional.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      professional.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesSpecialty = selectedSpecialties.length === 0 ||
      selectedSpecialties.some(spec =>
        professional.specialty.toLowerCase().includes(spec.toLowerCase()) ||
        spec.toLowerCase().includes(professional.specialty.toLowerCase().split(' ')[0])
      );

    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground leading-[40px] tracking-[-0.022em] mb-2">
          Buscar Profissionais
        </h1>
        <p className="text-sm text-muted-foreground leading-[22px] tracking-[-0.011em]">
          Encontre o profissional ideal para sua jornada
        </p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-placeholder transition-colors group-focus-within:text-primary" />
          <Input
            type="text"
            placeholder="Buscar por nome, especialidade..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-[52px] pl-12 pr-4 bg-card border-2 border-border rounded-xl text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all shadow-sm hover:shadow-md"
          />
        </div>

        {/* Specialty Chips - Multiselect */}
        <div className="p-5 bg-card rounded-xl border border-border shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-foreground-secondary font-medium">
              <Filter className="w-4 h-4" />
              Especialidades:
            </div>
            {selectedSpecialties.length > 0 && (
              <Button
                variant="ghost"
                onClick={clearAllFilters}
                className="flex items-center gap-1 text-xs text-destructive hover:text-destructive-dark font-medium transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                Limpar filtros
              </Button>
            )}
          </div>

          <div className="flex gap-2 flex-wrap">
            {specialties.map((specialty) => {
              const isSelected = selectedSpecialties.includes(specialty.id);
              return (
                <Button
                  key={specialty.id}
                  variant="ghost"
                  onClick={() => toggleSpecialty(specialty.id)}
                  className={`h-[36px] px-4 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-2 ${
                    isSelected
                      ? 'bg-primary text-white shadow-lg shadow-primary/25 scale-105'
                      : 'bg-secondary text-foreground-secondary hover:bg-primary/10 hover:text-primary hover:border hover:border-primary/30 hover:scale-105'
                  }`}
                >
                  {specialty.label}
                  {isSelected && <X className="w-3.5 h-3.5" />}
                </Button>
              );
            })}
          </div>

          {/* Selected count indicator */}
          {selectedSpecialties.length > 0 && (
            <div className="pt-2 border-t border-secondary">
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold text-primary">{selectedSpecialties.length}</span>
                {selectedSpecialties.length === 1 ? ' especialidade selecionada' : ' especialidades selecionadas'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{filteredProfessionals.length}</span> profissionais encontrados
        </p>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProfessionals.map((professional) => (
          <div
            key={professional.id}
            onClick={() => onViewProfile(professional)}
            className="bg-card rounded-2xl border border-border p-6 hover:shadow-2xl transition-all duration-300 group hover:scale-[1.02] cursor-pointer relative"
          >
            {/* Featured Badge */}
            {professional.featured && (
              <div className="absolute top-3 right-3 px-3 py-2 bg-primary text-white rounded-full shadow-lg flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="text-xs font-semibold">Destaque</span>
              </div>
            )}

            {/* Avatar and Header */}
            <div className="flex items-start gap-4 mb-5">
              <div className="relative flex-shrink-0">
                <img
                  src={professional.photo}
                  alt={professional.name}
                  className="w-20 h-20 rounded-full object-cover shadow-lg ring-4 ring-secondary group-hover:ring-ring/20 group-hover:scale-110 transition-all duration-300"
                />
                {professional.available && (
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary border-4 border-white rounded-full" />
                )}
              </div>

              <div className="flex-1 min-w-0 pt-1">
                <h3 className="text-lg font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-1 group-hover:text-primary transition-colors">
                  {professional.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em] mb-2">
                  {professional.specialty}
                </p>
                {/* Rating */}
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                  <span className="text-xs font-semibold text-foreground">
                    {professional.rating}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({professional.reviews})
                  </span>
                </div>
              </div>
            </div>

            {/* Experience Badge */}
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center px-3 py-2 bg-primary-lighter text-primary rounded-full text-xs font-semibold">
                {professional.experience} de experiência
              </span>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 text-xs text-foreground-secondary mb-4 bg-background px-3 py-2 rounded-lg">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              {professional.location}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-5">
              {professional.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-2 bg-primary-lightest text-primary rounded-lg text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Price and Action */}
            <div className="flex items-center justify-between pt-4 border-t-2 border-secondary">
              <div>
                <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wide mb-0.5">
                  A partir de
                </p>
                <p className="text-xl font-bold text-foreground">
                  R$ {professional.price}
                </p>
              </div>
              <Button className="h-[48px] px-5 bg-primary text-white rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all hover:scale-110">
                Ver Perfil
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
