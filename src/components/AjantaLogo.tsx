import React from 'react';

interface AjantaLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const AjantaLogo: React.FC<AjantaLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = false,
}) => {
  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 38 : 30;
  const primaryText = variant === 'light' ? '#ffffff' : '#222D68';
  const secondaryText = variant === 'light' ? '#7dd3fc' : '#0080CC';

  return (
    <span className={`ajanta-logo ajanta-logo-${size}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="11" fill="#222D68" />
        {/* Orbital vitality arc */}
        <path
          d="M9.5 24.5C9.5 16.8 15.8 10.5 23.5 10.5C26.4 10.5 29.1 11.4 31.3 13"
          stroke="#0080CC"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Stylized 'a' pharma sweep */}
        <path
          d="M20.2 12.2L29.2 28.5H24.6L20.2 20.1L15.8 28.5H11.2L20.2 12.2Z"
          fill="#ffffff"
        />
        {/* Coral-orange innovation pulse dot */}
        <circle cx="20.2" cy="26.5" r="3" fill="#FF6B35" />
      </svg>

      <span className="ajanta-wordmark-wrap">
        <span className="ajanta-wordmark" style={{ color: primaryText }}>
          ajanta <span style={{ color: secondaryText }}>pharma</span>
        </span>
        {showTagline && (
          <span className="ajanta-tagline" style={{ color: variant === 'light' ? '#cbd5e1' : '#64748b' }}>
            Empathy • Innovation • Technology
          </span>
        )}
      </span>
    </span>
  );
};
