import Layer1 from '../../../imports/Layer1-51-2666';

interface KenwellLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export function KenwellLogo({ size = 'md', showText = false, className = '' }: KenwellLogoProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-9 h-9',
    lg: 'w-14 h-14',
  };

  const textSizeClasses = {
    sm: 'text-[12px]',
    md: 'text-[14px]',
    lg: 'text-[18px]',
  };

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className={`${sizeClasses[size]} flex-shrink-0`}>
        <Layer1 />
      </div>
      {showText && (
        <span className={`${textSizeClasses[size]} font-semibold text-[#10B981]`}>
          Kenwell
        </span>
      )}
    </div>
  );
}