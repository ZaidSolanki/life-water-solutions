const Logo = ({ className = '', size = 'default' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    default: 'w-8 h-8',
    lg: 'w-10 h-10',
    xl: 'w-12 h-12',
  };

  return (
    <svg
      className={`${sizeClasses[size]} ${className}`}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Life Water Solutions Logo"
    >
      <defs>
        <linearGradient id="waterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5BC0DE" />
          <stop offset="100%" stopColor="#7AD7F0" />
        </linearGradient>
        <linearGradient id="navyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E3A5D" />
          <stop offset="100%" stopColor="#144A7A" />
        </linearGradient>
      </defs>
      
      <circle cx="60" cy="60" r="55" fill="url(#navyGradient)" />
      
      <path
        d="M60 25 C45 25 35 35 35 50 C35 65 45 75 60 95 C75 75 85 65 85 50 C85 35 75 25 60 25 Z"
        fill="url(#waterGradient)"
        opacity="0.2"
      />
      
      <path
        d="M60 32 C48 32 40 40 40 52 C40 64 48 72 60 88 C72 72 80 64 80 52 C80 40 72 32 60 32 Z"
        fill="url(#waterGradient)"
        opacity="0.4"
      />
      
      <path
        d="M60 38 C51 38 45 44 45 53 C45 62 51 68 60 80 C69 68 75 62 75 53 C75 44 69 38 60 38 Z"
        fill="url(#waterGradient)"
      />
      
      <path
        d="M50 55 Q55 50 60 55 Q65 50 70 55"
        stroke="#0E3A5D"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.8"
      />
      
      <path
        d="M48 62 Q55 57 60 62 Q65 57 72 62"
        stroke="#0E3A5D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.6"
      />
      
      <circle cx="60" cy="60" r="8" fill="#0E3A5D" opacity="0.9" />
      
      <text
        x="60"
        y="100"
        fontFamily="Georgia, serif"
        fontSize="10"
        fontWeight="bold"
        fill="#0E3A5D"
        textAnchor="middle"
        letterSpacing="2"
      >
        AQUA
      </text>
    </svg>
  );
};

export default Logo;