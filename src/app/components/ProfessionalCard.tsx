import { Star, Calendar } from 'lucide-react';
import { Professional } from '../types';
import { motion } from 'motion/react';
import { Button } from './ui/button';

interface ProfessionalCardProps {
  professional: Professional;
  onSchedule: (professional: Professional) => void;
}

export function ProfessionalCard({ professional, onSchedule }: ProfessionalCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="bg-card rounded-xl shadow-sm border border-border overflow-hidden hover:shadow-md hover:border-border transition-all"
    >
      {/* Header */}
      <div className="p-6">
        <div className="flex gap-4 mb-4">
          {/* Photo */}
          <img
            src={professional.photo}
            alt={professional.name}
            className="w-16 h-16 rounded-full object-cover flex-shrink-0"
          />

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground mb-1 line-clamp-1">
              {professional.name}
            </h3>
            <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
              {professional.specialty}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-rating text-rating" />
                <span className="font-semibold text-foreground">
                  {professional.rating.toFixed(1)}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">
                ({professional.reviewCount})
              </span>
              <span className="text-sm text-placeholder">•</span>
              <span className="text-sm text-muted-foreground">
                {professional.experience} anos
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {professional.description}
        </p>

        {/* Approaches */}
        <div className="flex flex-wrap gap-2 mb-4">
          {professional.approach.slice(0, 3).map((approach) => (
            <span
              key={approach}
              className="text-xs px-3 py-1 bg-secondary text-foreground rounded-md"
            >
              {approach}
            </span>
          ))}
          {professional.approach.length > 3 && (
            <span className="text-xs px-3 py-1 bg-secondary text-muted-foreground rounded-md">
              +{professional.approach.length - 3}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <span className="text-2xl font-bold text-foreground">
              R$ {professional.price}
            </span>
            <span className="text-sm text-muted-foreground ml-1">/sessão</span>
          </div>

          <Button
            onClick={() => onSchedule(professional)}
            className="flex items-center gap-2 px-5 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-medium text-sm"
          >
            <Calendar className="w-4 h-4" />
            Agendar
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
